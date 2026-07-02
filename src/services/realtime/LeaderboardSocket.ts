import {env} from '../../config/env';
import {captureError, trackEvent} from '../observability';

export interface LeaderboardEvent {
  type: 'snapshot' | 'entry_updated';
  payload: unknown;
}

type EventHandler = (event: LeaderboardEvent) => void;

const MAX_BACKOFF_MS = 30_000;
const INITIAL_BACKOFF_MS = 1_000;
const POLLING_INTERVAL_MS = 30_000;

/**
 * Real-time leaderboard client.
 *
 * Maintains a WebSocket connection to receive leaderboard updates. On
 * disconnect it reconnects with exponential backoff (1s, 2s, 4s, ... capped
 * at 30s). If the socket cannot be established it falls back to polling every
 * 30 seconds so the UI never goes stale.
 */
export class LeaderboardSocket {
  private socket: WebSocket | null = null;
  private backoffMs = INITIAL_BACKOFF_MS;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private pollingTimer: ReturnType<typeof setInterval> | null = null;
  private closedByUser = false;

  constructor(
    private readonly challengeId: string,
    private readonly onEvent: EventHandler,
    private readonly onConnectionChange: (
      state: 'connecting' | 'connected' | 'reconnecting' | 'polling',
    ) => void,
    private readonly pollFallback: () => Promise<void>,
  ) {}

  connect(): void {
    this.closedByUser = false;
    this.onConnectionChange('connecting');
    try {
      const url = `${env.wsBaseUrl}/challenges/${this.challengeId}/leaderboard`;
      this.socket = new WebSocket(url);
      this.socket.onopen = this.handleOpen;
      this.socket.onmessage = this.handleMessage;
      this.socket.onerror = this.handleError;
      this.socket.onclose = this.handleClose;
    } catch (error) {
      captureError(error, {scope: 'LeaderboardSocket.connect'});
      this.startPolling();
    }
  }

  /** Force an immediate reconnect, e.g. when the app returns to foreground. */
  forceReconnect(): void {
    this.teardownSocket();
    this.backoffMs = INITIAL_BACKOFF_MS;
    this.connect();
  }

  disconnect(): void {
    this.closedByUser = true;
    this.teardownSocket();
    this.stopPolling();
  }

  private handleOpen = (): void => {
    this.backoffMs = INITIAL_BACKOFF_MS;
    this.stopPolling();
    this.onConnectionChange('connected');
    trackEvent('leaderboard.ws_connected', {challengeId: this.challengeId});
  };

  private handleMessage = (event: WebSocketMessageEvent): void => {
    try {
      const parsed = JSON.parse(event.data as string) as LeaderboardEvent;
      this.onEvent(parsed);
    } catch (error) {
      captureError(error, {scope: 'LeaderboardSocket.message'});
    }
  };

  private handleError = (): void => {
    this.onConnectionChange('reconnecting');
  };

  private handleClose = (): void => {
    if (this.closedByUser) {
      return;
    }
    this.scheduleReconnect();
  };

  private scheduleReconnect(): void {
    this.onConnectionChange('reconnecting');
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }
    // Start polling so data stays fresh while we retry the socket.
    this.startPolling();
    this.reconnectTimer = setTimeout(() => {
      this.connect();
      this.backoffMs = Math.min(this.backoffMs * 2, MAX_BACKOFF_MS);
    }, this.backoffMs);
  }

  private startPolling(): void {
    if (this.pollingTimer) {
      return;
    }
    this.onConnectionChange('polling');
    void this.pollFallback();
    this.pollingTimer = setInterval(() => {
      void this.pollFallback();
    }, POLLING_INTERVAL_MS);
  }

  private stopPolling(): void {
    if (this.pollingTimer) {
      clearInterval(this.pollingTimer);
      this.pollingTimer = null;
    }
  }

  private teardownSocket(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.socket) {
      this.socket.onopen = null;
      this.socket.onmessage = null;
      this.socket.onerror = null;
      this.socket.onclose = null;
      this.socket.close();
      this.socket = null;
    }
  }
}

import type { Socket as UDPSocket } from 'node:dgram';
import type { Server as NETServer } from 'node:net';

declare module 'mbr-proxy' {
  type TargetParams = {
    host: string;
    port: number;
  };
  type RequestInfo = {
    address: string;
    port: number;
  };
  type Listeners<P> = {
    listen?: (this: P) => void;
    message?: (this: P, message: Buffer, info: RequestInfo) => void;
    error?: (this: P, error: any) => void;
  };

  class UDPProxy {
    server: null | UDPSocket;
    target: null | TargetParams;
    listeners: Listeners<UDPProxy>;
    port: number;

    bind(target: TargetParams): this;
    listen(port: number): this;
    on(listeners: Listeners<UDPProxy>): this;
  }

  class TCPProxy {
    server: null | NETServer;
    target: null | TargetParams;
    listeners: Listeners<TCPProxy>;
    port: number;

    bind(target: TargetParams): this;
    listen(port: number): this;
    on(listeners: Listeners<TCPProxy>): this;
  }
}

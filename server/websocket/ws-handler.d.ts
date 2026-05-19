declare module 'nitro/websocket' {
  export function defineWebSocketHandler(handler: {
    open?: (peer: any) => void | Promise<void>
    message?: (peer: any, message: any) => void | Promise<void>
    close?: (peer: any) => void | Promise<void>
    error?: (peer: any, error: any) => void | Promise<void>
  }): any
}
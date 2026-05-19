export interface WebSocketPlugin {
  send: (type: string, data: any) => void
  on: (type: string, handler: Function) => void
  off: (type: string, handler: Function) => void
  isConnected: () => boolean
}

declare module '#app' {
  interface NuxtApp {
    $ws: WebSocketPlugin
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $ws: WebSocketPlugin
  }
}

export {}
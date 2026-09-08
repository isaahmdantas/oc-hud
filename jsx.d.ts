import "solid-js"
import "@opentui/solid"

declare module "solid-js" {
  namespace JSX {
    interface IntrinsicElements {
      box: {
        flexDirection?: "row" | "column"
        width?: string
        gap?: number
        children?: any
      }
      text: {
        fg?: string
        children?: any
      }
      Show: {
        when: boolean
        children: any
      }
      For: {
        each: any[]
        children: (item: any, index: number) => any
      }
    }
  }
}

declare module "@opencode/plugin/tui" {
  interface Context {
    config: {
      get: <T>(key: string) => T | undefined
    }
  }
}
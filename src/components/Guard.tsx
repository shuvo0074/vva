"use client";

import { Component, type ReactNode } from "react";

/** If a 3D scene fails for any reason, it disappears and the page carries on. */
export class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

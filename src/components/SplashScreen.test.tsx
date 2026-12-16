import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Link, Route, Routes } from "react-router-dom";
import SplashScreen from "./SplashScreen";

describe("launch lifecycle", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => { cleanup(); vi.useRealTimers(); });

  it("opens the incoming page automatically without changing its destination", () => {
    const open = vi.fn();
    render(<SplashScreen><MemoryRouter initialEntries={["/name/42"]}><Routes>
      <Route path="/name/42" element={<button onClick={open}>Save name</button>} />
    </Routes></MemoryRouter></SplashScreen>);
    expect(screen.queryByRole("button", { name: "Save name" })).toBeNull();
    act(() => { vi.advanceTimersByTime(3200); });
    act(() => { vi.advanceTimersByTime(400); });
    fireEvent.click(screen.getByRole("button", { name: "Save name" }));
    expect(open).toHaveBeenCalledTimes(1);
  });

  it("lets visitors skip and keeps subsequent navigation uninterrupted", () => {
    const open = vi.fn();
    render(<SplashScreen><MemoryRouter><Routes>
      <Route path="/" element={<Link to="/discover">Browse names</Link>} />
      <Route path="/discover" element={<button onClick={open}>Open name</button>} />
    </Routes></MemoryRouter></SplashScreen>);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("link", { name: "Browse names" }));
    fireEvent.click(screen.getByRole("button", { name: "Open name" }));
    act(() => { vi.advanceTimersByTime(3000); });
    fireEvent.click(screen.getByRole("button", { name: "Open name" }));
    expect(open).toHaveBeenCalledTimes(2);
  });
});
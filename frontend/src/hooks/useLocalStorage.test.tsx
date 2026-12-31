import { renderHook, act } from "@testing-library/react";
import { expect, test, describe, beforeEach } from "vitest";
import { z } from "zod";
import useLocalStorage from "@/hooks/useLocalStorage";

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("initializes from localStorage", () => {
    localStorage.setItem("ls-key", "1");
    const { result } = renderHook(() => useLocalStorage<number>("ls-key", 0));
    expect(result.current[0]).toBe(1);
  });

  test("updates localStorage when value changes", () => {
    const { result } = renderHook(() => useLocalStorage<number>("ls-key", 0));
    act(() => {
      const [, setValue] = result.current;
      setValue(5);
    });
    expect(localStorage.getItem("ls-key")).toBe("5");
  });

  test("stores object values", () => {
    const { result } = renderHook(() =>
      useLocalStorage<Record<string, number>>("ls-obj", { a: 1 }),
    );
    act(() => {
      const [, setValue] = result.current;
      setValue((prev) => ({ ...prev, b: 2 }));
    });
    expect(localStorage.getItem("ls-obj")).toBe(JSON.stringify({ a: 1, b: 2 }));
  });

  test("falls back to initialValue when stored value fails schema validation", () => {
    const schema = z.object({ count: z.number() });
    localStorage.setItem("ls-schema", JSON.stringify({ count: "invalid" }));

    const { result } = renderHook(() =>
      useLocalStorage("ls-schema", { count: 0 }, schema),
    );

    expect(result.current[0]).toEqual({ count: 0 });
  });

  test("accepts stored value when it matches schema", () => {
    const schema = z.object({ count: z.number() });
    localStorage.setItem("ls-schema", JSON.stringify({ count: 42 }));

    const { result } = renderHook(() =>
      useLocalStorage("ls-schema", { count: 0 }, schema),
    );

    expect(result.current[0]).toEqual({ count: 42 });
  });
});

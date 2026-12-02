import { render } from "@testing-library/react";
import { Provider, createStore } from "jotai";

import { StartOverlay } from "./start-overlay.component";
import { audioStatusAtom } from "../../core/state";

const renderWithStore = (store = createStore()) =>
  render(
    <Provider store={store}>
      <StartOverlay />
    </Provider>,
  );

test("shows the tap-to-play button while audio is locked", () => {
  const { getByRole } = renderWithStore();
  expect(getByRole("button", { name: /tap to play/i })).toBeInTheDocument();
});

test("hides once audio is running", () => {
  const store = createStore();
  store.set(audioStatusAtom, "running");
  const { queryByRole } = renderWithStore(store);
  expect(queryByRole("button", { name: /tap to play/i })).toBeNull();
});

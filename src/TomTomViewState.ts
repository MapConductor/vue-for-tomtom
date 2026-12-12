import {
  TomTomViewState,
  type TomTomViewStateInterface,
  type TomTomViewStateParams,
} from '@mapconductor/js-for-tomtom';

/**
 * Creates the view state for a `<TomTomMapView>`. The Vue counterpart of
 * react-for-tomtom's `useTomTomViewState`: call it once in `setup()`.
 *
 * The state is a plain object on purpose. Keep it out of `ref()` /
 * `reactive()` (a deep proxy would wrap the map controller it holds); to
 * follow the camera, use `@camera-move-end` or read `state.cameraPosition`
 * in a handler.
 */
export function useTomTomViewState(params: TomTomViewStateParams = {}): TomTomViewStateInterface {
  return new TomTomViewState(params);
}

import { useObservedMapViewState } from '@mapconductor/js-sdk-vue/internal';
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
 * `reactive()` (a deep proxy would wrap the map controller it holds).
 * `state.cameraPosition`, `state.mapDesignType` and `state.uiSettings` are
 * reactive reads all the same: a template that reads one follows the map.
 */
export function useTomTomViewState(params: TomTomViewStateParams = {}): TomTomViewStateInterface {
  return useObservedMapViewState(new TomTomViewState(params));
}

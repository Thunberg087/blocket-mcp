import { BlocketApiError, blocketClient } from '../client.js';
import {
  AD_TYPES,
  BOAT_SORT_ORDERS,
  BOAT_TYPES,
  CAR_COLORS,
  CAR_MODELS,
  CAR_SORT_ORDERS,
  CAR_TRANSMISSIONS,
  CAR_WHEEL_DRIVES,
  CATEGORIES,
  LOCATIONS,
  MC_MODELS,
  MC_SORT_ORDERS,
  MC_TYPES,
  SORT_ORDERS,
  SUB_CATEGORIES,
  type AdType,
  type BoatSearchParams,
  type BoatSortOrder,
  type BoatType,
  type CarColor,
  type CarModel,
  type CarSearchParams,
  type CarSortOrder,
  type CarTransmission,
  type CarWheelDrive,
  type Category,
  type Location,
  type McModel,
  type McSearchParams,
  type McSortOrder,
  type McType,
  type SearchParams,
  type SortOrder,
  type SubCategory,
} from '../types.js';

export interface ToolResult {
  content: Array<{ type: 'text'; text: string }>;
  isError?: boolean;
}

function ok(data: unknown): ToolResult {
  return {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
  };
}

function fail(message: string): ToolResult {
  return {
    content: [{ type: 'text', text: message }],
    isError: true,
  };
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function asNumber(value: unknown): number | undefined {
  return typeof value === 'number' && !Number.isNaN(value) ? value : undefined;
}

function asStringArray(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  return value.filter((v): v is string => typeof v === 'string');
}

function filterOptions(group: string | undefined): Record<string, readonly string[]> {
  const all = {
    locations: LOCATIONS,
    categories: CATEGORIES,
    sub_categories: SUB_CATEGORIES,
    sort_orders: SORT_ORDERS,
    car_sort_orders: CAR_SORT_ORDERS,
    boat_sort_orders: BOAT_SORT_ORDERS,
    mc_sort_orders: MC_SORT_ORDERS,
    car_models: CAR_MODELS,
    car_colors: CAR_COLORS,
    car_transmissions: CAR_TRANSMISSIONS,
    car_wheel_drives: CAR_WHEEL_DRIVES,
    boat_types: BOAT_TYPES,
    mc_models: MC_MODELS,
    mc_types: MC_TYPES,
    ad_types: AD_TYPES,
  };

  if (!group || group === 'all') return all;

  const key = group as keyof typeof all;
  if (key in all) {
    return { [key]: all[key] };
  }

  return { error: [`Unknown group "${group}". Use one of: ${Object.keys(all).join(', ')}, all`] };
}

export async function handleToolCall(
  name: string,
  args: Record<string, unknown>,
): Promise<ToolResult> {
  try {
    switch (name) {
      case 'search': {
        const query = asString(args.query);
        if (!query) return fail('Missing required parameter: query');
        const params: SearchParams = {
          query,
          page: asNumber(args.page),
          sort_order: asString(args.sort_order) as SortOrder | undefined,
          locations: asStringArray(args.locations) as Location[] | undefined,
          category: asString(args.category) as Category | undefined,
          sub_category: asString(args.sub_category) as SubCategory | undefined,
        };
        return ok(await blocketClient.search(params));
      }

      case 'search_cars': {
        const params: CarSearchParams = {
          query: asString(args.query),
          page: asNumber(args.page),
          sort_order: asString(args.sort_order) as CarSortOrder | undefined,
          locations: asStringArray(args.locations) as Location[] | undefined,
          models: asStringArray(args.models) as CarModel[] | undefined,
          price_from: asNumber(args.price_from),
          price_to: asNumber(args.price_to),
          year_from: asNumber(args.year_from),
          year_to: asNumber(args.year_to),
          milage_from: asNumber(args.milage_from),
          milage_to: asNumber(args.milage_to),
          colors: asStringArray(args.colors) as CarColor[] | undefined,
          transmissions: asStringArray(args.transmissions) as CarTransmission[] | undefined,
          wheel_drive: asStringArray(args.wheel_drive) as CarWheelDrive[] | undefined,
          horsepower_from: asNumber(args.horsepower_from),
          horsepower_to: asNumber(args.horsepower_to),
          org_id: asNumber(args.org_id),
        };
        return ok(await blocketClient.searchCars(params));
      }

      case 'search_boats': {
        const params: BoatSearchParams = {
          query: asString(args.query),
          page: asNumber(args.page),
          sort_order: asString(args.sort_order) as BoatSortOrder | undefined,
          types: asStringArray(args.types) as BoatType[] | undefined,
          locations: asStringArray(args.locations) as Location[] | undefined,
          price_from: asNumber(args.price_from),
          price_to: asNumber(args.price_to),
          length_from: asNumber(args.length_from),
          length_to: asNumber(args.length_to),
          org_id: asNumber(args.org_id),
        };
        return ok(await blocketClient.searchBoats(params));
      }

      case 'search_motorcycles': {
        const params: McSearchParams = {
          query: asString(args.query),
          page: asNumber(args.page),
          sort_order: asString(args.sort_order) as McSortOrder | undefined,
          models: asStringArray(args.models) as McModel[] | undefined,
          types: asStringArray(args.types) as McType[] | undefined,
          locations: asStringArray(args.locations) as Location[] | undefined,
          price_from: asNumber(args.price_from),
          price_to: asNumber(args.price_to),
          engine_volume_from: asNumber(args.engine_volume_from),
          engine_volume_to: asNumber(args.engine_volume_to),
          org_id: asNumber(args.org_id),
        };
        return ok(await blocketClient.searchMc(params));
      }

      case 'get_ad': {
        const id = asNumber(args.id);
        const type = asString(args.type) as AdType | undefined;
        if (id === undefined) return fail('Missing required parameter: id');
        if (!type) return fail('Missing required parameter: type');
        if (!(AD_TYPES as readonly string[]).includes(type)) {
          return fail(`Invalid type "${type}". Must be one of: ${AD_TYPES.join(', ')}`);
        }
        return ok(await blocketClient.getAd({ id, type }));
      }

      case 'list_filter_options': {
        return ok(filterOptions(asString(args.group)));
      }

      default:
        return fail(`Unknown tool: ${name}`);
    }
  } catch (err) {
    if (err instanceof BlocketApiError) {
      return fail(err.message);
    }
    return fail(err instanceof Error ? err.message : String(err));
  }
}

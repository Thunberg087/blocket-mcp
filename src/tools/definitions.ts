import type { Tool } from '@modelcontextprotocol/sdk/types.js';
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
} from '../types.js';

const locationEnum = [...LOCATIONS];
const categoryEnum = [...CATEGORIES];
const subCategoryEnum = [...SUB_CATEGORIES];
const sortOrderEnum = [...SORT_ORDERS];
const carSortOrderEnum = [...CAR_SORT_ORDERS];
const boatSortOrderEnum = [...BOAT_SORT_ORDERS];
const mcSortOrderEnum = [...MC_SORT_ORDERS];
const carModelEnum = [...CAR_MODELS];
const carColorEnum = [...CAR_COLORS];
const carTransmissionEnum = [...CAR_TRANSMISSIONS];
const carWheelDriveEnum = [...CAR_WHEEL_DRIVES];
const boatTypeEnum = [...BOAT_TYPES];
const mcModelEnum = [...MC_MODELS];
const mcTypeEnum = [...MC_TYPES];
const adTypeEnum = [...AD_TYPES];

export const toolDefinitions: Tool[] = [
  {
    name: 'search',
    description:
      'Search Blocket for general listings (electronics, furniture, clothing, etc.). ' +
      'Returns JSON with a docs array of matching ads. ' +
      'locations filters by Swedish län (county), not city.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search term (required). Swedish works best, e.g. "iPhone 15", "Soffa".',
        },
        page: {
          type: 'number',
          description: 'Page number (default: 1)',
        },
        sort_order: {
          type: 'string',
          enum: sortOrderEnum,
          description: 'Sort order (default: RELEVANCE)',
        },
        locations: {
          type: 'array',
          items: { type: 'string', enum: locationEnum },
          description:
            'Filter by Swedish län (county). Example: STOCKHOLM includes all of Stockholm County.',
        },
        category: {
          type: 'string',
          enum: categoryEnum,
          description: 'Top-level category filter',
        },
        sub_category: {
          type: 'string',
          enum: subCategoryEnum,
          description: 'Sub-category filter (use list_filter_options for the full list)',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'search_cars',
    description:
      'Search used cars on Blocket with vehicle-specific filters ' +
      '(make, year, mileage, transmission, color, horsepower). ' +
      'Note: mileage params are spelled milage_from / milage_to to match the API.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional free-text search term',
        },
        page: {
          type: 'number',
          description: 'Page number (default: 1)',
        },
        sort_order: {
          type: 'string',
          enum: carSortOrderEnum,
          description: 'Sort order',
        },
        locations: {
          type: 'array',
          items: { type: 'string', enum: locationEnum },
          description: 'Filter by Swedish län (county)',
        },
        models: {
          type: 'array',
          items: { type: 'string', enum: carModelEnum },
          description: 'Car makes/brands to filter by',
        },
        price_from: { type: 'number', description: 'Minimum price in SEK' },
        price_to: { type: 'number', description: 'Maximum price in SEK' },
        year_from: { type: 'number', description: 'Earliest model year' },
        year_to: { type: 'number', description: 'Latest model year' },
        milage_from: {
          type: 'number',
          description: 'Minimum mileage in km (API spelling: milage)',
        },
        milage_to: {
          type: 'number',
          description: 'Maximum mileage in km (API spelling: milage)',
        },
        colors: {
          type: 'array',
          items: { type: 'string', enum: carColorEnum },
          description: 'Exterior color filters',
        },
        transmissions: {
          type: 'array',
          items: { type: 'string', enum: carTransmissionEnum },
          description: 'Transmission type',
        },
        wheel_drive: {
          type: 'array',
          items: { type: 'string', enum: carWheelDriveEnum },
          description: 'Wheel drive: FWD, RWD, FOUR (4WD), TWO',
        },
        horsepower_from: { type: 'number', description: 'Minimum horsepower' },
        horsepower_to: { type: 'number', description: 'Maximum horsepower' },
        org_id: { type: 'number', description: 'Filter by dealer organization ID' },
      },
    },
  },
  {
    name: 'search_boats',
    description: 'Search used boats on Blocket with boat-specific filters (type, length, price).',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional free-text search term',
        },
        page: {
          type: 'number',
          description: 'Page number (default: 1)',
        },
        sort_order: {
          type: 'string',
          enum: boatSortOrderEnum,
          description: 'Sort order',
        },
        types: {
          type: 'array',
          items: { type: 'string', enum: boatTypeEnum },
          description: 'Boat class/type filters',
        },
        locations: {
          type: 'array',
          items: { type: 'string', enum: locationEnum },
          description: 'Filter by Swedish län (county)',
        },
        price_from: { type: 'number', description: 'Minimum price in SEK' },
        price_to: { type: 'number', description: 'Maximum price in SEK' },
        length_from: { type: 'number', description: 'Minimum length in feet' },
        length_to: { type: 'number', description: 'Maximum length in feet' },
        org_id: { type: 'number', description: 'Filter by dealer organization ID' },
      },
    },
  },
  {
    name: 'search_motorcycles',
    description:
      'Search used motorcycles on Blocket with MC-specific filters ' +
      '(make, type, engine volume, price).',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional free-text search term',
        },
        page: {
          type: 'number',
          description: 'Page number (default: 1)',
        },
        sort_order: {
          type: 'string',
          enum: mcSortOrderEnum,
          description: 'Sort order',
        },
        models: {
          type: 'array',
          items: { type: 'string', enum: mcModelEnum },
          description: 'Motorcycle makes/brands',
        },
        types: {
          type: 'array',
          items: { type: 'string', enum: mcTypeEnum },
          description: 'Motorcycle type filters',
        },
        locations: {
          type: 'array',
          items: { type: 'string', enum: locationEnum },
          description: 'Filter by Swedish län (county)',
        },
        price_from: { type: 'number', description: 'Minimum price in SEK' },
        price_to: { type: 'number', description: 'Maximum price in SEK' },
        engine_volume_from: {
          type: 'number',
          description: 'Minimum engine volume in cc',
        },
        engine_volume_to: {
          type: 'number',
          description: 'Maximum engine volume in cc',
        },
        org_id: { type: 'number', description: 'Filter by dealer organization ID' },
      },
    },
  },
  {
    name: 'get_ad',
    description:
      'Get full details for a specific Blocket listing by ID and ad type. ' +
      'Use an id from search results. Match type to the search that found it ' +
      '(recommerce for general search, car/boat/mc for vehicle searches).',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Listing ID from search results',
        },
        type: {
          type: 'string',
          enum: adTypeEnum,
          description: 'Ad type: recommerce, car, boat, or mc',
        },
      },
      required: ['id', 'type'],
    },
  },
  {
    name: 'list_filter_options',
    description:
      'Return static enum lists for BlocketAPI filters ' +
      '(locations, categories, car models, boat types, etc.). ' +
      'Use this when you need valid enum values without guessing.',
    inputSchema: {
      type: 'object',
      properties: {
        group: {
          type: 'string',
          enum: [
            'all',
            'locations',
            'categories',
            'sub_categories',
            'sort_orders',
            'car_models',
            'car_colors',
            'car_transmissions',
            'car_wheel_drives',
            'boat_types',
            'mc_models',
            'mc_types',
            'ad_types',
          ],
          description: 'Which option group to return (default: all)',
        },
      },
    },
  },
];

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const encodedAuth = 'NjE4NzQyOjdjMjA1OTllYjIzYmUyNzZlOGM4YWNlOGJlZjg4MGMy';

export const astrologyApi = createApi({
  reducerPath: 'astrologyApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://json.astrologyapi.com/v1/',
    prepareHeaders: (headers) => {
      headers.set('Authorization', `Basic ${encodedAuth}`);
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({

    getLalKitab: builder.mutation({
      query: (body) => ({
        url: 'lalkitab_horoscope',
        method: 'POST',
        body,
      }),
    }),

    getBirthDetails: builder.mutation({
      query: (body) => ({
        url: 'birth_details',
        method: 'POST',
        body,
      }),
    }),
    getAstroDetails: builder.mutation({
      query: (body) => ({
        url: 'astro_details',
        method: 'POST',
        body,
      }),
    }),
    getBasicPanchang: builder.mutation({
      query: (body) => ({
        url: 'basic_panchang',
        method: 'POST',
        body,
      }),
    }),


    getPlanets: builder.mutation({
      query: (body) => ({
        url: 'planets',
        method: 'POST',
        body,
      }),
    }),

    getVimAll: builder.mutation({
      query: (body) => ({
        url: 'major_vdasha',
        method: 'POST',
        body,
      }),
    }),

    // getPlNature: builder.mutation({
    //   query: (body) => ({
    //     url: ' planet_nature',
    //     method: 'POST',
    //     body,
    //   }),
    // }),

    getGenPred: builder.mutation({
      query: (body) => ({
        url: 'general_nakshatra_report',
        method: 'POST',
        body,
      }),
    }),

    getChartKundli: builder.mutation({
      query: ({ chartType, body }) => {
        const finalType = chartType === 'chalit' ? ':chalit' : chartType;
        return {
          url: `horo_chart_image/${encodeURIComponent(finalType)}`,
          method: 'POST',
          body,
        };
      },
    }),

  }),
});

export const {
  useGetLalKitabMutation,
  useGetBirthDetailsMutation,
  useGetChartKundliMutation,
  useGetAstroDetailsMutation,
  useGetBasicPanchangMutation,
  useGetPlanetsMutation,
  useGetVimAllMutation,
  // useGetPlNatureMutation,
  useGetGenPredMutation,


} = astrologyApi;
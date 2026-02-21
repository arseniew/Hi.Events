import { useQuery } from "@tanstack/react-query";
import { QueryFilters } from "../types.ts";
import { eventsClientPublic } from "../api/event.client.ts";

export const GET_GLOBAL_EVENTS_PUBLIC_QUERY = 'getGlobalEventsPublic';

export const useGetGlobalEventsPublic = (pagination: QueryFilters, options?: { enabled?: boolean }) => {
    return useQuery({
        ...getGlobalEventsPublicQuery(pagination),
        enabled: options?.enabled ?? true
    });
}

export const getGlobalEventsPublicQuery = (pagination: QueryFilters) => ({
    queryKey: [GET_GLOBAL_EVENTS_PUBLIC_QUERY, pagination],

    queryFn: async () => {
        return await eventsClientPublic.all(pagination);
    }
});

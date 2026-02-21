import { LoaderFunctionArgs } from "react-router";
import { getQueryClient } from "../utilites/ssrQueryClient.ts";
import { getGlobalEventsPublicQuery } from "../queries/useGetGlobalEventsPublic.ts";
import { getOrganizerPublicQuery } from "../queries/useGetOrganizerPublic.ts";

export const publicGlobalRouteLoader = async ({ request }: LoaderFunctionArgs) => {
    const url = new URL(request.url);
    const pageNumber = url.searchParams.get('page') ? parseInt(url.searchParams.get('page')!) : 1;

    try {
        // Fetch Organizer 1 to use as default theme for this page
        let organizer;
        try {
            organizer = await getQueryClient().fetchQuery(getOrganizerPublicQuery(1));
        } catch (e) {
            // It's possible organizer 1 doesn't exist, ignore and use fallbacks
            organizer = null;
        }

        const eventsData = await getQueryClient().fetchQuery(
            getGlobalEventsPublicQuery({
                pageNumber: pageNumber,
                perPage: 30,
                sortBy: 'start_date',
                sortDirection: 'asc',
                additionalParams: {
                    eventsStatus: 'upcoming',
                },
                filterFields: {}
            })
        );

        return {
            organizer,
            eventsData,
        };
    } catch (error: any) {
        if (error instanceof Response) {
            throw error;
        }

        if (error?.response?.status === 404) {
            return { organizer: null, eventsData: null };
        }
        throw error;
    }
}

import { useLoaderData, useLocation, useNavigate } from "react-router";
import { Event, GenericPaginatedResponse, Organizer } from "../../../types.ts";
import { t } from "@lingui/macro";
import { PoweredByFooter } from "../../common/PoweredByFooter";
import { removeTransparency } from "../../../utilites/colorHelper.ts";
import { getConfig } from "../../../utilites/config.ts";
import { Pagination } from "../../common/Pagination";
import { computeThemeVariables, validateThemeSettings } from "../../../utilites/themeUtils.ts";
import { Anchor } from '@mantine/core';
import { EventCard } from '../OrganizerHomepage/EventCard';
import classes from '../OrganizerHomepage/OrganizerHomepage.module.scss';
import React, { useEffect } from 'react';
import { Helmet } from "react-helmet-async";

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        setTimeout(() => {
            window.scrollTo(0, 0);
        }, 100);
    }, [pathname]);

    return null;
}

export const GlobalEventsDirectory = () => {
    const loaderData = useLoaderData() as {
        organizer: Organizer | null;
        eventsData: GenericPaginatedResponse<Event>;
    };

    const navigate = useNavigate();

    // Theme settings from user 1's organizer profile
    const rawThemeSettings = loaderData.organizer?.settings?.homepage_theme_settings;
    const themeSettings = validateThemeSettings(rawThemeSettings);
    const cssVars = computeThemeVariables(themeSettings);
    const backgroundType = themeSettings.background_type;

    const organizerCover = loaderData.organizer?.images?.find(img => img.type === 'ORGANIZER_COVER');

    const themeStyles = {
        '--organizer-bg-color': themeSettings.background,
        '--organizer-content-bg-color': cssVars['--theme-surface'],
        '--organizer-primary-color': themeSettings.accent,
        '--organizer-primary-text-color': cssVars['--theme-text-primary'],
        '--organizer-secondary-color': cssVars['--theme-text-secondary'],
        '--organizer-secondary-text-color': cssVars['--theme-text-tertiary'],
        '--organizer-accent-contrast': cssVars['--theme-accent-contrast'],
        '--organizer-accent-soft': cssVars['--theme-accent-soft'],
        '--organizer-accent-muted': cssVars['--theme-accent-muted'],
        '--organizer-border-color': cssVars['--theme-border'],
    } as React.CSSProperties;

    const events = loaderData.eventsData?.data || [];
    const eventsData = loaderData.eventsData;

    return (
        <>
            <ScrollToTop />

            <Helmet>
                <title>{t`Events Directory`} | {getConfig("VITE_APP_NAME", "Hi.Events")}</title>
            </Helmet>

            <main className={classes.pageWrapper} style={themeStyles} data-mode={themeSettings.mode}>
                <style>
                    {`
                        body, .ssr-loader {
                            background-color: ${removeTransparency(themeSettings.background)} !important;
                        }
                    `}
                </style>

                <div
                    className={classes.background}
                    style={{ backgroundColor: 'var(--organizer-bg-color)' }}
                />

                <div className={classes.container}>
                    <div className={classes.wrapper}>

                        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
                            <h1 style={{ color: 'var(--organizer-primary-text-color)', margin: 0, fontSize: '2rem' }}>
                                {getConfig("VITE_APP_NAME", "Hi.Events")} {t`Directory`}
                            </h1>
                            <p style={{ color: 'var(--organizer-secondary-color)', marginTop: '10px' }}>
                                {t`Discover upcoming events`}
                            </p>
                        </div>

                        {/* Events Section */}
                        <div className={classes.eventsSection} style={{ marginTop: 0 }}>
                            <div className={classes.eventsList}>
                                {events.length === 0 ? (
                                    <div className={classes.noEvents}>
                                        <p>{t`No upcoming events`}</p>
                                    </div>
                                ) : (
                                    <div className={classes.eventsContainer}>
                                        {events.map((event) => (
                                            <EventCard
                                                key={event.id}
                                                event={event as Event}
                                                primaryColor={themeSettings.accent}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                            {eventsData && eventsData.meta.total > eventsData.meta.per_page && (
                                <div className={classes.paginationWrapper}>
                                    <Pagination
                                        size="sm"
                                        siblings={1}
                                        marginTop={0}
                                        total={eventsData.meta.last_page}
                                        value={eventsData.meta.current_page}
                                        onChange={(page) => {
                                            navigate(`/?page=${page}`);
                                        }}
                                        className={classes.paginationComponent}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className={classes.footerSection}>
                            <div className={classes.footerLinks}>
                                <Anchor
                                    href={getConfig('VITE_PRIVACY_URL', 'https://hi.events/privacy-policy?utm_source=app-directory-footer')}
                                    className={classes.footerLink}
                                >
                                    {t`Privacy Policy`}
                                </Anchor>
                                <span className={classes.footerSeparator}>•</span>
                                <Anchor
                                    href={getConfig('VITE_TOS_URL', 'https://hi.events/terms-of-service?utm_source=app-directory-footer')}
                                    className={classes.footerLink}
                                >
                                    {t`Terms of Service`}
                                </Anchor>
                            </div>
                            <PoweredByFooter className={classes.poweredByFooter} />
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default GlobalEventsDirectory;

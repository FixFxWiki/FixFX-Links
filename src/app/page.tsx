import { Metadata } from 'next';
import { Suspense } from 'react';
import LinkHubContent from '@/components/layouts/links/LinkHubContent';
import Loader from '@/components/static/Loader';
import { getProfile } from '@/data/linksData';

export default function LinksPage() {
    const profile = getProfile();

    return (
        <Suspense fallback={<Loader />}>
            <LinkHubContent profile={profile} />
        </Suspense>
    );
}

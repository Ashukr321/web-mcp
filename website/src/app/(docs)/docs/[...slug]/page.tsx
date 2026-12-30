import { docMetadata, docParams, DocView } from "@/views/doc";

interface Props {
    params: Promise<{ slug: string[] }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => docParams;

export const generateMetadata = async ({ params }: Props) =>
    docMetadata((await params).slug, "en");

export default async function DocPage({ params }: Props) {
    return <DocView slug={(await params).slug} locale="en" />;
}

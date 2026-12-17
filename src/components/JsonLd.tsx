import { Helmet } from 'react-helmet-async';

/** Inserta datos estructurados (schema.org) como JSON-LD en el <head>. */
export const JsonLd = ({ data }: { data: object }) => (
    <Helmet>
        <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
);

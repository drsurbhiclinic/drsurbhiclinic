import { Helmet } from "react-helmet";
import Constants from "../Constants";

const MetaDecorator = ({ title, description, path = "", image = "assets/img/drsurbhi.jpeg" }) => {
    const url = `${Constants.SITE_URL}${path}`;
    const imageUrl = image.startsWith("http") ? image : `${Constants.SITE_URL}/${image.replace(/^\//, "")}`;

    return (
        <Helmet>
            {title && <title>{title}</title>}
            {description && <meta name="description" content={description} />}
            <link rel="canonical" href={url} />

            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            {title && <meta property="og:title" content={title} />}
            {description && <meta property="og:description" content={description} />}
            <meta property="og:image" content={imageUrl} />

            <meta name="twitter:card" content="summary_large_image" />
            {title && <meta name="twitter:title" content={title} />}
            {description && <meta name="twitter:description" content={description} />}
            <meta name="twitter:image" content={imageUrl} />
        </Helmet>
    );
}

export default MetaDecorator;
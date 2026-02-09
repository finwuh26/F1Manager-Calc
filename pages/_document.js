
import Document, { Html, Head, Main, NextScript } from 'next/document'

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          {/* Fonts */}
          <link
            href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700&display=swap"
            rel="stylesheet"
          />
          
          {/* SEO Meta Tags */}
          <meta name="description" content="F1 Manager Setup Calculator - Optimize your Formula 1 Manager car setups with our advanced calculator. Find the perfect setup for every track." />
          <meta name="keywords" content="F1 Manager, F1 Setup Calculator, Formula 1, Car Setup, Racing, F1 Game" />
          <meta name="author" content="ieb" />
          <link rel="canonical" href="https://f1setup.it" key="canonical" />
          
          {/* Open Graph / Facebook */}
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://f1setup.it/" />
          <meta property="og:title" content="F1 Manager Setup Calculator" />
          <meta property="og:description" content="Optimize your Formula 1 Manager car setups with our advanced calculator. Find the perfect setup for every track." />
          <meta property="og:site_name" content="F1 Manager Setup Calculator" />
          
          {/* Twitter */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:url" content="https://f1setup.it/" />
          <meta name="twitter:title" content="F1 Manager Setup Calculator" />
          <meta name="twitter:description" content="Optimize your Formula 1 Manager car setups with our advanced calculator. Find the perfect setup for every track." />
          <meta name="twitter:creator" content="@CyberHono" />
          
          {/* Favicon and App Icons */}
          <link rel="icon" type="image/x-icon" href="/favicon.ico" />
          <meta name="theme-color" content="#1976d2" />
          
          {/* Manifest for PWA support */}
          <link rel="manifest" href="/manifest.json" />
        </Head>
        <body>
        <Main/>
        <NextScript/>
        <div dangerouslySetInnerHTML={{
          __html: `<script async
                  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3253159471656308"
                  crossOrigin="anonymous"></script>`
        }}/>
        <div
          dangerouslySetInnerHTML={{__html: `<script defer data-domain="f1setup.it" src="https://analytics.nekoko.it/js/script.js"></script>`}}/>
        </body>
      </Html>
    )
  }
}

export default MyDocument
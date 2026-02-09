import React, {useEffect, useState} from 'react';

const timeout = 200;

interface GoogleAdProps {
  classNames?: string;
  slot: string;
  googleAdId: string;
  style?: React.CSSProperties;
  format?: string;
}

function GoogleAd({ classNames = "", slot, googleAdId, style, format = "autorelaxed" }: GoogleAdProps) {

  const [googleInit, setGoogleInit] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!googleInit) {
      const timer = setTimeout(() => {
        if (typeof window !== 'undefined')
          ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      }, timeout);
      setGoogleInit(timer);
    }

    return () => {
      if (googleInit) clearTimeout(googleInit);
    }
  }, [googleInit])

  return (
    <div className={classNames}>
      <ins
        className="adsbygoogle"
        style={style || { display: 'block', width: 768, height: 90, textAlign: "center" }}
        data-ad-client={googleAdId}
        data-ad-slot={slot}
        data-ad-format={format || "auto"}
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
}

export default GoogleAd;

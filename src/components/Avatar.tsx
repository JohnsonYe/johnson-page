import { useState } from "react";
import { site } from "../data/site";

export function Avatar() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="portrait">
      <div className="avatar">
        {failed ? (
          <div className="avatar-fallback" role="img" aria-label={site.name}>
            <span>{site.monogram}</span>
          </div>
        ) : (
          <img
            className="avatar-photo"
            src={site.avatarPath}
            alt={site.name}
            width={240}
            height={240}
            fetchPriority="high"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}

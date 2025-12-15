// Rightbar.jsx
import { useEffect, useState , useRef } from "react";
import "./rightbar.css";
import { Link } from "react-router-dom";
import Online from "../online/online";
import { PresenceApi , ProfileApi  } from "../../api/api";// axios instance w/ baseURL + withCredentials
import { resolveAvatarSrc, DEFAULT_AVATAR_URL } from "../../utils/image";
export default function Rightbar() {
    const [onlineFriends, setOnlineFriends] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState(null);

      const avatarCache = useRef(new Map());        // id -> url
      const [avatars, setAvatars] = useState({});   // state für re-render

    useEffect(() => {
        let cancelled = false;
        let timer;

        const load = async () => {
            try {
                const { data } = await PresenceApi.onlineFriends(); // GET /presence/friends
                if (!cancelled) setOnlineFriends(Array.isArray(data) ? data : []);
            } catch (e) {
                if (!cancelled)
                    setErr(
                        e.response?.data?.message ||
                        e.message ||
                        "Failed to load online friends"
                    );
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        // initial fetch + polling
        load();
        timer = setInterval(load, 15000); // every 15s

        return () => {
            cancelled = true;
            clearInterval(timer);
        };
    }, []);

    // 2) Profil-Avatare für Online-Friends nachladen & cachen
    useEffect(() => {
        if (!onlineFriends?.length) return;
        let cancelled = false;

        (async () => {
            const ids = [...new Set(onlineFriends.map(u => u?.id).filter(Boolean))];
            const missing = ids.filter(id => !avatarCache.current.has(id));
            if (missing.length === 0) return;

            const results = await Promise.all(
                missing.map(async (id) => {
                    try {
                        const { data } = await ProfileApi.getByUserId(id); // -> { urlProfilePicture }
                        const url = resolveAvatarSrc(data?.urlProfilePicture);
                        return [id, url || DEFAULT_AVATAR_URL];
                    } catch {
                        return [id, DEFAULT_AVATAR_URL];
                    }
                })
            );

            if (cancelled) return;

            results.forEach(([id, url]) => avatarCache.current.set(id, url));
            setAvatars(prev => ({ ...prev, ...Object.fromEntries(results) }));
        })();

        return () => { cancelled = true; };
    }, [onlineFriends]);

    if (loading) return null;
    if (err) return <div className="rightbar">Error: {err}</div>;

    return (
        <div className="rightbar">
            <div className="rightbarWrapper">
                <h4 className="rightbarTitle">Find a Match!</h4>
                <p className="rightbarText">
                    Looking for other pet owners with similar interests or needs? Try our
                    matching feature!
                </p>
                <Link to="/match" className="rightbarMatchButton">
                    Go to Matching Page
                </Link>

                <hr className="sidebarHr" />
                <h4 className="rightbarTitle">Online Friends</h4>
                <ul className="rightbarFriendList">
                    {onlineFriends.map((u) => {
                        const avatarUrl = avatars[u.id] || DEFAULT_AVATAR_URL;
                        return <Online key={u.id} user={u} avatarUrl={avatarUrl} />;
                    })}
                </ul>
            </div>
        </div>
    );
}
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/firebase";
import { addUser, removeUser } from "../utils/userSlice";
import {DEFAULT_AVATAR} from "../utils/constants";


const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = () => {
    setMenuOpen(false);
    signOut(auth).catch((error) => {
      console.error("Sign-out error:", error);
    });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid,
            email,
            displayName,
            photoURL,
          })
        );
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, [dispatch, navigate]);

  return (
    <header className="fixed top-0 left-0 z-20 flex w-full items-center justify-between bg-black px-4 py-3 md:px-8 md:py-4">
      {/* Logo: smaller on mobile, full size on desktop */}
      <img
        className="w-24 sm:w-32 md:w-40"
        src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAVIENVPMEM3Kn4hVzJseX4N8xPjtBDIpwuFDucWksdxQZ8Ss6Xf8U_vt7ThYYfRmzq0x1CS3nOwTGyVrgADvwfB_tPiK_liS2RjvI40RJSzbKRk-o8b3nCxHfCCnBsyB2XBB9_vRoSmN.svg"
        alt="Netflix Logo"
      />

      {user && (
        <div className="flex items-center gap-2.5 md:gap-4">
          {/* Go-GPT Button */}
          <button
            type="button"
            className="flex cursor-pointer items-center gap-1 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/30 transition duration-200 hover:brightness-110 active:scale-95 md:px-4 md:text-sm"
          >
            <span>✦</span>
            <span>GPT-Riyaz</span>
          </button>

          {/* Desktop View: Inline Name + Sign Out (Hidden on Mobile) */}
          <div className="hidden items-center gap-3 md:flex">
            <img
              className="h-9 w-9 rounded bg-red-400 object-cover"
              alt="User Avatar"
              src={user.photoURL || DEFAULT_AVATAR}
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = DEFAULT_AVATAR;
              }}
            />
            <span className="max-w-[140px] truncate text-sm font-semibold text-white">
              {user.displayName || user.email}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="cursor-pointer rounded-md border border-white/25 bg-neutral-900 px-3.5 py-1.5 text-sm font-medium text-white transition duration-200 hover:border-white/60 hover:bg-neutral-800 active:scale-95"
            >
              Sign out
            </button>
          </div>

          {/* Mobile View: Profile Avatar Tile with Dropdown (Hidden on Desktop) */}
          <div className="relative md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex cursor-pointer items-center gap-1 rounded p-0.5 focus:outline-none"
              aria-label="Open profile menu"
            >
              <img
                className="h-8 w-8 rounded bg-red-400 object-cover ring-1 ring-white/25"
                alt="User Avatar"
                src={user.photoURL || DEFAULT_AVATAR}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = DEFAULT_AVATAR;
                }}
              />
              <span
                className={`text-[10px] text-neutral-300 transition-transform duration-200 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2.5 w-48 rounded-md border border-white/15 bg-neutral-950 py-2 text-sm text-white shadow-2xl">
                <div className="border-b border-white/15 px-3.5 py-2">
                  <p className="truncate font-semibold text-white">
                    {user.displayName || "Viewer"}
                  </p>
                  <p className="truncate text-xs text-neutral-400">
                    {user.email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-1 w-full cursor-pointer px-3.5 py-2 text-left text-sm font-medium text-red-400 transition hover:bg-white/10"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
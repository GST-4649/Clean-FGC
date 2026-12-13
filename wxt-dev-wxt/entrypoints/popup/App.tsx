import './App.css';
import {useEffect} from "react";
import {markBadgeSeen} from "@/entrypoints/utils/runResult.ts";
import {useStorage} from "@/entrypoints/hooks/useStorage.ts";
import GamesList from "@/entrypoints/components/GamesList.tsx";
import {ActiveTabs} from "@/entrypoints/enums/activeTabs.ts";
import Settings from "@/entrypoints/components/Settings.tsx";
import PopupHeader from "@/entrypoints/components/PopupHeader.tsx";
import SignInNotice from "@/entrypoints/components/SignInNotice.tsx";
import {useCurrentGames} from "@/entrypoints/hooks/useCurrentGames.ts";
import {useNewGames} from "@/entrypoints/hooks/useNewGames.ts";
import {t, tPlural} from "@/entrypoints/utils/i18n.ts";

function App() {
    const [activeTab, setActiveTab] = useStorage<ActiveTabs>("activeTab", ActiveTabs.MAIN);
    const freeGames = useCurrentGames();
    const newGames = useNewGames(freeGames);
    // On the Settings tab, how many games wait on the other one.
    const tabNewCount = activeTab === ActiveTabs.MAIN ? newGames.count : 0;

    // In an effect, not the render body: a throw here used to take the whole
    // popup down with it, and clearing the badge is a side effect either way.
    // The claims counted so far are seen now (see runResult.ts).
    useEffect(() => {
        markBadgeSeen().catch((e: unknown) => console.error("Clearing the badge failed:", e));
    }, []);

    // Picks up sign-ins GOG, IndieGala and Prime Gaming can't report from their
    // own pages. Nothing listens during tests or an extension reload.
    useEffect(() => {
        browser.runtime.sendMessage({target: "background", action: "recheckLogins"}).catch(() => {});
    }, []);

    return (
        <div className="App">
            <PopupHeader/>
            <SignInNotice/>
            <nav className="tabs" aria-label={t("tabsLabel")}>
                <button type="button" onClick={() => setActiveTab(ActiveTabs.MAIN)}
                        className={activeTab === ActiveTabs.MAIN ? 'active' : ''}
                        aria-current={activeTab === ActiveTabs.MAIN ? 'page' : undefined}>{t("settingsTab")}
                </button>
                <button type="button" onClick={() => setActiveTab(ActiveTabs.FREE_GAMES)}
                        className={activeTab === ActiveTabs.FREE_GAMES ? 'active' : ''}
                        aria-current={activeTab === ActiveTabs.FREE_GAMES ? 'page' : undefined}
                        aria-label={tabNewCount > 0 ? `${t("freeGamesTab")}, ${tPlural("newGamesCount", tabNewCount)}` : undefined}>
                    {t("freeGamesTab")}
                    {tabNewCount > 0 && <span className="tab-count">{tabNewCount}</span>}
                </button>
            </nav>
            {activeTab === ActiveTabs.MAIN && <Settings newGamesCount={newGames.count}/>}
            {activeTab === ActiveTabs.FREE_GAMES && <GamesList freeGames={freeGames} newGames={newGames}/>}
        </div>
    );
}

export default App;

import {useStorageValue} from "@/entrypoints/hooks/useStorage.ts";
import {claimedCountLabel, runStatusLabel} from "@/entrypoints/utils/popupText.ts";
import {isListOnly, LIST_ONLY_KEY} from "@/entrypoints/utils/listOnly.ts";
import {CLAIM_PROGRESS_KEY, readClaimProgress} from "@/entrypoints/utils/claimProgress.ts";

function PopupHeader() {
    // Read-only and live: claim tabs count up while the popup is open. Unset
    // until the first claim; undefined until the first storage read is back,
    // so the count stays blank instead of opening on "0 games claimed".
    const counter = useStorageValue<number>("counter");
    // Shared with background.ts: also true during an alarm-triggered run.
    const isClaiming = useStorageValue<boolean>("isClaiming") === true;
    // A list-only run claims nothing: "Checking…", as its button says.
    const listOnly = isListOnly(useStorageValue<boolean>(LIST_ONLY_KEY));
    const progress = readClaimProgress(useStorageValue<unknown>(CLAIM_PROGRESS_KEY));

    return (
        <header className="app-header">
            <img className="app-logo" src="/icon/48.png" alt=""/>
            <div className="app-title">
                <div className="app-title-row">
                    <h1>Clean-FGC</h1>
                    {!window.location.pathname.includes("options") && (
                        <button type="button" className="open-full-page"
                                onClick={() => browser.runtime.openOptionsPage()}>
                            Open full page
                        </button>
                    )}
                </div>
                <p>
                    {counter !== undefined && claimedCountLabel(counter ?? 0)}
                    {isClaiming && <span className="app-claiming"> · {runStatusLabel(listOnly, progress)}</span>}
                </p>
            </div>
        </header>
    );
}

export default PopupHeader;

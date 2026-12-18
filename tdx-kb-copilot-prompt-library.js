/* TeamDynamix KB - Copilot Prompt Library, bootstrap version 10 (Catalogue title and simplified banner).
   The article needs only the unique wrapper and the catalogue table.
   No global variables, external libraries, or stylesheet tags. */
(function () {
  "use strict";

  const ROOT_CLASS = "tdx-kb-copilot-prompt-library";
  const TABLE_CLASS = "tdx-copilot-prompt-catalogue";
  const PREFIX = "[TDX Copilot Prompt Library]";
  const VERSION = "10";
  // Temporary diagnostic: verify execution even when the portal uses a different URL format.
  console.warn(PREFIX, "Script evaluated v" + VERSION + "; readyState:", document.readyState,
    "; path:", window.location.pathname);

  const ROOT_STYLE = "box-sizing:border-box;background:#F7F7F7;color:#262626;font:15px/1.55 system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;overflow-wrap:break-word;";
  const INTERFACE_HTML = "<section class=\"hero\" style=\"box-sizing:border-box;background:linear-gradient(115deg,#262626,#414141);color:white;border-bottom:4px solid #C4D600;position:relative;overflow:hidden;\"><div class=\"wrap\" style=\"box-sizing:border-box;max-width:1280px;margin:auto;padding:0 clamp(12px,3vw,32px);padding-top:38px;padding-bottom:38px;position:relative;z-index:1;padding-top:clamp(24px,4vw,38px);padding-bottom:clamp(24px,4vw,38px);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:16px;\"><div style=\"box-sizing:border-box;flex:1 1 420px;min-width:0;\"><div class=\"eyebrow\" style=\"box-sizing:border-box;font-size:11px;font-weight:750;text-transform:uppercase;letter-spacing:1.8px;color:#D8E459;\">Microsoft 365 · Reference resource</div><h1 style=\"box-sizing:border-box;font-size:clamp(29px,4vw,43px);line-height:1.13;letter-spacing:-1.4px;margin:9px 0 12px;color:#FFFFFF !important;\">Copilot Prompt Catalogue</h1><p style=\"box-sizing:border-box;max-width:690px;margin:0;color:#F7F7F7;font-size:16px;\">Explore reusable prompts for common academic and workplace tasks. Find an example, adapt it to your needs and copy it into Copilot if appropriate.</p><div class=\"hero-meta\" style=\"box-sizing:border-box;display:flex;gap:22px;flex-wrap:wrap;margin-top:23px;font-size:12px;color:#E6E6E6;\"><span style=\"box-sizing:border-box;\"><strong id=\"totalCount\" style=\"box-sizing:border-box;color:white;font-size:15px;\">0</strong> prompt templates</span></div></div><button class=\"linkbtn\" id=\"guideButton\" style=\"box-sizing:border-box;font:inherit;cursor:pointer;color:#262626 !important;border:1px solid #E6E6E6;border-radius:8px;background:white;padding:9px 14px;font-weight:650;text-decoration:none;display:inline-flex;align-items:center;gap:7px;font-size:13px;flex:0 0 auto;white-space:nowrap;\" type=\"button\">ⓘ Prompting guide</button></div></section>\n<main class=\"wrap\" style=\"box-sizing:border-box;max-width:1280px;margin:auto;padding:0 clamp(12px,3vw,32px);\">\n<div class=\"notice\" role=\"note\" style=\"box-sizing:border-box;display:flex;gap:12px;align-items:flex-start;margin:22px 0;background:#FFFFFF;border:1px solid #93AA24;border-left:4px solid #6A7E15;border-radius:10px;padding:13px 16px;color:#414141;font-size:13px;\"><span class=\"notice-icon\" aria-hidden=\"true\" style=\"box-sizing:border-box;font-weight:bold;font-size:17px;\">ⓘ</span><div style=\"box-sizing:border-box;\"><strong style=\"box-sizing:border-box;color:#262626;\">Use with care.</strong> Follow Douglas College’s academic integrity, privacy and information security guidelines. Review generated content before using it.</div></div>\n<div class=\"layout\" style=\"box-sizing:border-box;display:flex;flex-wrap:wrap;gap:clamp(14px,3vw,32px);align-items:flex-start;padding-bottom:45px;\">\n<aside class=\"sidebar\" aria-label=\"Prompt categories\" style=\"box-sizing:border-box;flex:1 1 225px;min-width:0;\"><div class=\"side-heading\" style=\"box-sizing:border-box;color:#585858;font-size:11px;letter-spacing:1.3px;font-weight:800;text-transform:uppercase;margin:0 0 9px 10px;\">Browse categories</div><nav id=\"categories\" class=\"side-list\" aria-label=\"Filter by category\" style=\"box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,175px),1fr));gap:3px;margin-bottom:25px;\"></nav><div class=\"tip\" style=\"box-sizing:border-box;border:1px solid #E6E6E6;background:#FFFFFF;border-radius:10px;padding:15px;font-size:12px;color:#585858;\"><strong style=\"box-sizing:border-box;display:block;color:#262626;font-size:13px;margin-bottom:6px;\">Make the prompt your own</strong>Specify your goal, context, constraints and desired output. Add only the information necessary for your task.<button id=\"guideSide\" style=\"box-sizing:border-box;font:inherit;cursor:pointer;color:inherit;padding:0;border:0;background:none;color:#414141;font-weight:700;text-decoration:underline;margin-top:8px;\" type=\"button\">Read the prompting guide</button></div></aside>\n<section class=\"content\" aria-labelledby=\"sectionTitle\" style=\"box-sizing:border-box;flex:999 1 420px;min-width:0;\"><h2 id=\"sectionTitle\" style=\"box-sizing:border-box;font-size:25px;letter-spacing:-.65px;margin:0 0 3px;\">All prompts</h2><p class=\"subtext\" id=\"sectionDescription\" style=\"box-sizing:border-box;color:#585858;margin:0 0 16px;font-size:13px;\">Browse examples or search for a task you want to explore.</p>\n<div class=\"search\" style=\"box-sizing:border-box;display:flex;gap:9px;align-items:center;border:1px solid #585858;background:white;border-radius:9px;padding:0 14px;box-shadow:0 2px 8px #26262608;height:48px;\"><svg width=\"19\" height=\"19\" viewbox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\" style=\"box-sizing:border-box;flex-shrink:0;color:#585858;\"><circle cx=\"11\" cy=\"11\" r=\"7\" style=\"box-sizing:border-box;\"></circle><path d=\"m16 16 5 5\" style=\"box-sizing:border-box;\"></path></svg><input id=\"search\" type=\"search\" aria-label=\"Search prompts\" placeholder=\"Search prompts, such as email, Excel or summaries…\" style=\"box-sizing:border-box;font:inherit;border:0;min-width:0;width:100%;height:100%;background:none;font-size:14px;\"><button id=\"clearSearch\" aria-label=\"Clear search\" hidden style=\"box-sizing:border-box;font:inherit;cursor:pointer;color:inherit;border:0;background:transparent;color:#585858;font-size:21px;padding:0 3px;\" type=\"button\">×</button></div>\n<div class=\"filters\" style=\"box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:16px 0 18px;\"><div class=\"audiences\" id=\"audiences\" aria-label=\"Filter by audience\" style=\"box-sizing:border-box;display:flex;gap:6px;flex-wrap:wrap;\"></div><div class=\"results\" id=\"results\" aria-live=\"polite\" style=\"box-sizing:border-box;font-size:12px;color:#585858;font-weight:600;\"></div></div>\n<div class=\"cards\" id=\"cards\" style=\"box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:14px;\"></div></section></div>\n</main>\n<footer class=\"footer\" style=\"box-sizing:border-box;background:white;border-top:1px solid #E6E6E6;font-size:12px;color:#585858;padding:22px 0;\"><div class=\"wrap\" style=\"box-sizing:border-box;max-width:1280px;margin:auto;padding:0 clamp(12px,3vw,32px);display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;\"><span style=\"box-sizing:border-box;\">College resources · Copilot prompt examples</span><span style=\"box-sizing:border-box;\">Independent reference resource · Not an official Microsoft product</span></div></footer>\n<dialog id=\"promptDialog\" aria-labelledby=\"dialogTitle\" style=\"box-sizing:border-box;padding:0;border:1px solid #E6E6E6;border-radius:15px;width:min(690px,calc(100% - 24px));max-height:90vh;color:#262626;box-shadow:0 20px 80px #00000060;background:white;font:inherit;\"><div class=\"dialog-header\" style=\"box-sizing:border-box;padding:22px 24px;border-bottom:1px solid #E6E6E6;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;background:#F7F7F7;padding:clamp(15px,3vw,24px);\"><div style=\"box-sizing:border-box;\"><div class=\"eyebrow\" id=\"dialogCategory\" style=\"box-sizing:border-box;font-size:11px;font-weight:750;text-transform:uppercase;letter-spacing:1.8px;color:#414141;\"></div><h2 id=\"dialogTitle\" style=\"box-sizing:border-box;margin:3px 0 0;font-size:23px;line-height:1.25;\"></h2></div><button class=\"close\" data-close=\"promptDialog\" aria-label=\"Close prompt\" style=\"box-sizing:border-box;font:inherit;cursor:pointer;color:inherit;border:none;background:none;font-size:27px;color:#585858;line-height:1;\" type=\"button\">×</button></div><div class=\"dialog-body\" style=\"box-sizing:border-box;padding:22px 24px;padding:clamp(15px,3vw,24px);\"><p id=\"dialogDescription\" style=\"box-sizing:border-box;margin-top:0;color:#585858;font-size:13px;\"></p><p style=\"box-sizing:border-box;margin-top:0;color:#585858;font-size:13px;\">Fill in the optional fields to personalize the template, or leave placeholders for later. You can edit the final prompt below after filling the fields. Changing a field regenerates the prompt.</p><div class=\"fields\" id=\"fields\" style=\"box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:0 12px;\"></div><label class=\"prompt-label\" for=\"preview\" style=\"box-sizing:border-box;display:block;font-size:12px;font-weight:750;margin:15px 0 5px;\">Your prompt</label><textarea id=\"preview\" spellcheck=\"false\" style=\"box-sizing:border-box;font:inherit;width:100%;border:1px solid #585858;border-radius:7px;padding:10px 12px;color:#262626;background:#FFFFFF;min-height:190px;resize:vertical;line-height:1.6;background:#F7F7F7;font-size:14px;\"></textarea></div><div class=\"dialog-actions\" style=\"box-sizing:border-box;display:flex;align-items:center;gap:9px;justify-content:flex-end;flex-wrap:wrap;padding:15px 24px;border-top:1px solid #E6E6E6;background:#F7F7F7;padding:clamp(12px,2vw,15px) clamp(15px,3vw,24px);\"><span class=\"copy-status\" id=\"copyStatus\" role=\"status\" aria-live=\"polite\" style=\"box-sizing:border-box;margin-right:auto;font-size:12px;color:#414141;font-weight:650;\"></span><button class=\"secondary\" id=\"resetPrompt\" style=\"box-sizing:border-box;font:inherit;cursor:pointer;color:inherit;border-radius:7px;font-size:12px;font-weight:700;padding:9px 12px;display:inline-flex;justify-content:center;align-items:center;gap:5px;background:white;border:1px solid #585858;color:#414141;\" type=\"button\">Reset template</button><button class=\"primary\" id=\"copyCustom\" style=\"box-sizing:border-box;font:inherit;cursor:pointer;color:inherit;border-radius:7px;font-size:12px;font-weight:700;padding:9px 12px;display:inline-flex;justify-content:center;align-items:center;gap:5px;background:#C4D600;color:#262626;border:1px solid #6A7E15;\" type=\"button\">Copy prompt</button></div></dialog>\n<dialog id=\"guideDialog\" aria-labelledby=\"guideTitle\" style=\"box-sizing:border-box;padding:0;border:1px solid #E6E6E6;border-radius:15px;width:min(690px,calc(100% - 24px));max-height:90vh;color:#262626;box-shadow:0 20px 80px #00000060;background:white;font:inherit;\"><div class=\"dialog-header\" style=\"box-sizing:border-box;padding:22px 24px;border-bottom:1px solid #E6E6E6;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;background:#F7F7F7;padding:clamp(15px,3vw,24px);\"><div style=\"box-sizing:border-box;\"><div class=\"eyebrow\" style=\"box-sizing:border-box;font-size:11px;font-weight:750;text-transform:uppercase;letter-spacing:1.8px;color:#414141;\">Reference guide</div><h2 id=\"guideTitle\" style=\"box-sizing:border-box;margin:3px 0 0;font-size:23px;line-height:1.25;\">Writing effective prompts</h2></div><button class=\"close\" data-close=\"guideDialog\" aria-label=\"Close guide\" style=\"box-sizing:border-box;font:inherit;cursor:pointer;color:inherit;border:none;background:none;font-size:27px;color:#585858;line-height:1;\" type=\"button\">×</button></div><div class=\"dialog-body\" style=\"box-sizing:border-box;padding:22px 24px;padding:clamp(15px,3vw,24px);\"><p style=\"box-sizing:border-box;margin-top:0;color:#585858;font-size:13px;\">A prompt is an instruction or question you give Copilot. A useful starting point includes:</p><ol class=\"guide-list\" style=\"box-sizing:border-box;padding-left:19px;color:#585858;font-size:14px;\"><li style=\"box-sizing:border-box;margin:10px 0;\"><strong style=\"box-sizing:border-box;color:#262626;\">Goal:</strong> Describe what you want to accomplish.</li><li style=\"box-sizing:border-box;margin:10px 0;\"><strong style=\"box-sizing:border-box;color:#262626;\">Context:</strong> Provide relevant background, audience and source material.</li><li style=\"box-sizing:border-box;margin:10px 0;\"><strong style=\"box-sizing:border-box;color:#262626;\">Requirements:</strong> State limitations, tone, length and what to avoid.</li><li style=\"box-sizing:border-box;margin:10px 0;\"><strong style=\"box-sizing:border-box;color:#262626;\">Output:</strong> Specify the format, such as a table, outline or checklist.</li></ol><div class=\"example\" style=\"box-sizing:border-box;padding:15px;background:#D8E459;border-radius:8px;font-size:13px;color:#262626;\"><strong style=\"box-sizing:border-box;\">Example</strong><br style=\"box-sizing:border-box;\">Summarize the document I provide for a student audience. Identify its main points in five bullets and list any dates or actions separately. Use plain language. Do not add information that is not in the document; flag anything unclear.</div><h3 style=\"box-sizing:border-box;\">Before using the result</h3><ul class=\"guide-list\" style=\"box-sizing:border-box;padding-left:19px;color:#585858;font-size:14px;\"><li style=\"box-sizing:border-box;margin:10px 0;\">Check facts, calculations, citations and assumptions against reliable sources.</li><li style=\"box-sizing:border-box;margin:10px 0;\">Confirm that your use complies with course and institutional policies.</li><li style=\"box-sizing:border-box;margin:10px 0;\">Use approved tools and avoid sharing restricted information.</li><li style=\"box-sizing:border-box;margin:10px 0;\">Revise the prompt or output as necessary. Features and access can vary by account.</li></ul></div><div class=\"dialog-actions\" style=\"box-sizing:border-box;display:flex;align-items:center;gap:9px;justify-content:flex-end;flex-wrap:wrap;padding:15px 24px;border-top:1px solid #E6E6E6;background:#F7F7F7;padding:clamp(12px,2vw,15px) clamp(15px,3vw,24px);\"><button class=\"primary\" data-close=\"guideDialog\" style=\"box-sizing:border-box;font:inherit;cursor:pointer;color:inherit;border-radius:7px;font-size:12px;font-weight:700;padding:9px 12px;display:inline-flex;justify-content:center;align-items:center;gap:5px;background:#C4D600;color:#262626;border:1px solid #6A7E15;\" type=\"button\">Done</button></div></dialog>\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\" hidden style=\"box-sizing:border-box;position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:12px 19px;background:#262626;color:white;border-radius:9px;box-shadow:0 4px 20px #0003;z-index:10;max-width:90vw;font-size:13px;\"></div>";

  function findCatalogue() {
    const byClass = document.querySelector("table." + TABLE_CLASS);
    if (byClass && byClass.tagName === "TABLE") return byClass;
    // Fallback if the editor removes the catalogue class.
    for (const caption of document.querySelectorAll("table > caption")) {
      if (caption.textContent.trim() === "TDX Copilot prompt catalogue") {
        return caption.parentElement;
      }
    }
    return null;
  }

  function initialize() {
    if (document.readyState === "loading") return false;
    let root = document.querySelector("." + ROOT_CLASS);
    const catalogue = findCatalogue();

    // Unrelated portal pages must remain untouched.
    if (!root && !catalogue) return false;
    if (!catalogue) {
      if (root.dataset.tdxCopilotStatus !== "missing-catalogue") {
        root.dataset.tdxCopilotStatus = "missing-catalogue";
        console.warn(PREFIX, "The script loaded, but the prompt table was not found.");
      }
      return false;
    }

    if (!root) {
      root = document.createElement("div");
      root.className = ROOT_CLASS;
      catalogue.parentNode.insertBefore(root, catalogue);
      root.appendChild(catalogue);
    }

    if (root.dataset.tdxCopilotInitialized === "true" &&
        root.querySelector("#cards") &&
        root.querySelector("#search") &&
        root.querySelector("#promptDialog")) return true;
    delete root.dataset.tdxCopilotInitialized;

    // Build the interface with JavaScript so editor sanitization cannot
    // remove the search controls, buttons, or native dialog elements.
    const required = ["categories", "audiences", "cards", "search", "clearSearch", "totalCount",
      "sectionTitle", "sectionDescription", "results", "guideButton", "guideSide", "guideDialog",
      "promptDialog", "dialogTitle", "dialogCategory", "dialogDescription", "fields", "preview",
      "resetPrompt", "copyCustom", "copyStatus", "toast"];
    const existingDialog = root.querySelector("#promptDialog");
    const needsInterface = root.dataset.tdxCopilotStatus === "ready" ||
      root.dataset.tdxCopilotStatus === "error" ||
      !required.every(id => root.querySelector("#" + id)) ||
      !existingDialog || typeof existingDialog.showModal !== "function";

    root.style.cssText += ";" + ROOT_STYLE;
    root.dataset.tdxCopilotStatus = "initializing";
    root.dataset.tdxCopilotVersion = VERSION;
    try {
      if (needsInterface) {
        // Keep only the original catalogue and replace sanitized UI.
        if (!root.contains(catalogue)) root.appendChild(catalogue);
        root.replaceChildren(catalogue);
        root.insertAdjacentHTML("beforeend", INTERFACE_HTML);
      }
      catalogue.hidden = true;
      catalogue.style.display = "none";
      if (!required.every(id => root.querySelector("#" + id))) {
        throw new Error("Required interface elements could not be created.");
      }

    /* Read the editable catalogue from the HTML. No prompt content is stored here. */
    const seenIds = new Set();
    const prompts = [];
    for (const row of Array.from(catalogue.rows).filter(row => row.cells.length && row.cells[0].tagName === "TD")) {
      const values = Array.from(row.cells, cell => cell.textContent.trim());
      if (values.length !== 7 || values.some(value => !value)) continue;
      const [id, category, audience, app, title, description, prompt] = values;
      if (!/^[a-zA-Z0-9_-]+$/.test(id) || seenIds.has(id)) continue;
      if (!["Students", "Employees", "Everyone"].includes(audience)) continue;
      if (["All prompts", "Saved prompts"].includes(category)) continue;
      seenIds.add(id);
      prompts.push({ id, category, audience, app, title, description, prompt });
    }

    /* APPLICATION LOGIC — no external libraries or network requests. */
    const $ = id => root.querySelector("#" + id);
    const categoryIcons={"All prompts":"▦","Saved prompts":"☆","Getting started":"◉","Learning and study":"◫","Writing and communication":"✎","Documents and research":"▤","Meetings and teamwork":"◎","Data and spreadsheets":"▥","Presentations":"▣","Planning and productivity":"☷"};
    const categories=["All prompts","Saved prompts",...new Set(prompts.map(p=>p.category))];
    const state={category:"All prompts",audience:"All audiences",query:"",active:null};
    let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem("college-prompt-favorites-v1")||"[]"))}catch(e){}
    let toastTimer;
    function escapeHTML(x){return String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
    function showDialog(dialog) {
      if (typeof dialog.showModal === "function") {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
        dialog.style.display = "block";
        dialog.style.position = "fixed";
        dialog.style.top = "5vh";
        dialog.style.left = "50%";
        dialog.style.transform = "translateX(-50%)";
        dialog.style.zIndex = "10000";
      }
    }
    function closeDialog(dialog) {
      if (!dialog) return;
      if (typeof dialog.close === "function") dialog.close();
      else { dialog.removeAttribute("open"); dialog.style.display = "none"; }
    }
    function toast(message){if($("promptDialog").hasAttribute("open")){$("copyStatus").textContent=message;return}const el=$("toast");el.textContent=message;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2800)}
    function audienceMatches(p){return state.audience==="All audiences"||p.audience==="Everyone"||p.audience===state.audience}
    function searchMatches(p){const haystack=[p.title,p.description,p.category,p.audience,p.app,p.prompt].join(" ").toLowerCase();return state.query.trim().toLowerCase().split(/\s+/).every(t=>haystack.includes(t))}
    function categoryMatches(p,c){return c==="All prompts"||(c==="Saved prompts"?saved.has(p.id):p.category===c)}
    /* Inline styling for generated controls. No stylesheet is inserted. */
    const inlineRules = [
  [
    "*",
    "box-sizing:border-box"
  ],
  [
    "button",
    "font:inherit"
  ],
  [
    "input",
    "font:inherit"
  ],
  [
    "textarea",
    "font:inherit"
  ],
  [
    "select",
    "font:inherit"
  ],
  [
    "button",
    "cursor:pointer"
  ],
  [
    "button",
    "color:inherit"
  ],
  [
    ".nav",
    "display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;border:1px solid transparent;background:transparent;text-align:left;border-radius:8px;font-weight:550;font-size:13px"
  ],
  [
    ".nav.active",
    "background:#D8E459;border-color:#93AA24;color:#262626;font-weight:750"
  ],
  [
    ".nav .count",
    "margin-left:auto;color:#585858;font-size:11px"
  ],
  [
    ".navicon",
    "width:19px;text-align:center;font-size:16px"
  ],
  [
    ".chip",
    "border:1px solid #E6E6E6;border-radius:7px;background:white;padding:7px 12px;font-size:12px;font-weight:650"
  ],
  [
    ".chip.active",
    "background:#C4D600;color:#262626;border-color:#6A7E15"
  ],
  [
    ".card",
    "display:flex;flex-direction:column;background:white;border:1px solid #E6E6E6;border-radius:12px;padding:18px;min-height:225px;box-shadow:0 2px 8px #26262608;transition:border-color .15s,box-shadow .15s"
  ],
  [
    ".card-top",
    "display:flex;justify-content:space-between;align-items:flex-start;gap:8px"
  ],
  [
    ".category",
    "color:#262626;background:#D8E459;border-radius:5px;padding:4px 8px;font-size:10px;font-weight:750;letter-spacing:.25px"
  ],
  [
    ".star",
    "border:0;background:none;color:#585858;font-size:22px;line-height:1;padding:2px 4px"
  ],
  [
    ".star.saved",
    "color:#6A7E15"
  ],
  [
    ".card h3",
    "font-size:17px;line-height:1.3;letter-spacing:-.2px;margin:13px 0 5px"
  ],
  [
    ".card p",
    "font-size:13px;color:#585858;margin:0 0 14px"
  ],
  [
    ".tags",
    "display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;margin-bottom:13px"
  ],
  [
    ".tag",
    "font-size:10px;font-weight:650;background:#F7F7F7;color:#414141;padding:3px 7px;border-radius:4px"
  ],
  [
    ".card-actions",
    "display:flex;gap:7px;border-top:1px solid #E6E6E6;padding-top:12px;flex-wrap:wrap"
  ],
  [
    ".primary",
    "border-radius:7px;font-size:12px;font-weight:700;padding:9px 12px;display:inline-flex;justify-content:center;align-items:center;gap:5px"
  ],
  [
    ".secondary",
    "border-radius:7px;font-size:12px;font-weight:700;padding:9px 12px;display:inline-flex;justify-content:center;align-items:center;gap:5px"
  ],
  [
    ".primary",
    "background:#C4D600;color:#262626;border:1px solid #6A7E15"
  ],
  [
    ".secondary",
    "background:white;border:1px solid #585858;color:#414141"
  ],
  [
    ".card-actions .primary",
    "flex:1"
  ],
  [
    ".empty",
    "padding:48px 16px;text-align:center;border:1px dashed #C9C9C9;border-radius:12px;background:white;grid-column:1/-1;color:#585858"
  ],
  [
    ".empty h3",
    "color:#262626;margin:0 0 5px"
  ],
  [
    ".field",
    "display:block;margin-bottom:13px"
  ],
  [
    ".field span",
    "display:block;font-weight:700;font-size:12px;margin-bottom:5px"
  ],
  [
    ".field input",
    "width:100%;border:1px solid #585858;border-radius:7px;padding:10px 12px;color:#262626;background:#FFFFFF"
  ],
  [
    ".field textarea",
    "width:100%;border:1px solid #585858;border-radius:7px;padding:10px 12px;color:#262626;background:#FFFFFF"
  ],
  [
    ".card",
    "min-width:0"
  ],
  [
    ".nav",
    "overflow-wrap:anywhere"
  ]
];

    function applyInlineStyles(container) {
      for (const [selector, declarations] of inlineRules) {
        for (const element of container.querySelectorAll(selector)) {
          element.style.cssText += ";" + declarations;
          if (element.tagName === "BUTTON") element.type = "button";
        }
      }
    }

    function render(){
     const available=prompts.filter(p=>audienceMatches(p)&&searchMatches(p));
     const list=available.filter(p=>categoryMatches(p,state.category));
     $("categories").innerHTML=categories.map(c=>'<button class="nav '+(c===state.category?'active':'')+'" data-category="'+escapeHTML(c)+'" aria-pressed="'+(c===state.category)+'"><span class="navicon" aria-hidden="true">'+escapeHTML(Object.prototype.hasOwnProperty.call(categoryIcons,c)?categoryIcons[c]:'▤')+'</span><span>'+escapeHTML(c)+'</span><span class="count">'+available.filter(p=>categoryMatches(p,c)).length+'</span></button>').join("");
     $("audiences").innerHTML=["All audiences","Students","Employees"].map(a=>'<button class="chip '+(a===state.audience?'active':'')+'" data-audience="'+a+'" aria-pressed="'+(a===state.audience)+'">'+a+'</button>').join("");
     $("sectionTitle").textContent=state.category;
     $("sectionDescription").textContent=state.category==="Saved prompts"?"Your bookmarked templates are saved in this browser when local storage is available.":"Browse examples or search for a task you want to explore.";
     $("results").textContent=list.length+" "+(list.length===1?"prompt":"prompts");
     $("clearSearch").hidden=!state.query;
     $("cards").innerHTML=list.length?list.map(p=>'<article class="card"><div class="card-top"><span class="category">'+escapeHTML(p.category)+'</span><button class="star '+(saved.has(p.id)?'saved':'')+'" data-save="'+p.id+'" aria-label="'+(saved.has(p.id)?'Remove saved prompt':'Save prompt')+': '+escapeHTML(p.title)+'" aria-pressed="'+saved.has(p.id)+'">'+(saved.has(p.id)?'★':'☆')+'</button></div><h3>'+escapeHTML(p.title)+'</h3><p>'+escapeHTML(p.description)+'</p><div class="tags"><span class="tag">'+escapeHTML(p.audience)+'</span><span class="tag">'+escapeHTML(p.app)+'</span></div><div class="card-actions"><button class="primary" data-open="'+p.id+'">Customize prompt</button><button class="secondary" data-copy="'+p.id+'">Copy template</button></div></article>').join(""):'<div class="empty"><h3>No prompts found</h3><p>Try a different search or category.</p><button class="secondary" id="resetFilters">Reset filters</button></div>';
     applyInlineStyles($("categories"));
     applyInlineStyles($("audiences"));
     applyInlineStyles($("cards"));
    }
    function selectCategory(c){state.category=c;render();root.querySelector('[data-category="'+CSS.escape(c)+'"]')?.focus()}
    function toggleSave(id){if(saved.has(id)){saved.delete(id);toast("Prompt removed from saved prompts")}else{saved.add(id);toast("Prompt saved")}try{localStorage.setItem("college-prompt-favorites-v1",JSON.stringify([...saved]))}catch(e){}render();root.querySelector('[data-save="'+id+'"]')?.focus()}
    async function copy(text){try{await navigator.clipboard.writeText(text);toast("Prompt copied");return}catch(e){}
     const el=document.createElement("textarea");el.value=text;el.style.position="fixed";el.style.opacity="0";const parent=root.querySelector("dialog[open]")||root;parent.append(el);el.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}el.remove();toast(ok?"Prompt copied":"Could not copy. Customize the prompt and copy the text manually.");}
    function updatePreview(){$("copyStatus").textContent="";const values=Object.create(null);$("fields").querySelectorAll("input").forEach(el=>values[el.dataset.field]=el.value.trim());$("preview").value=state.active.prompt.replace(/\[([^\]]+)\]/g,(m,n)=>values[n]||m)}
    function openPrompt(id){const p=prompts.find(p=>p.id===id);if(!p)return;state.active=p;$("copyStatus").textContent="";$("dialogTitle").textContent=p.title;$("dialogCategory").textContent=p.category;$("dialogDescription").textContent=p.description;
     const fields=[...new Set([...p.prompt.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1]))];
     $("fields").innerHTML=fields.map(n=>'<label class="field"><span>'+escapeHTML(n)+'</span><input type="text" data-field="'+escapeHTML(n)+'" placeholder="'+escapeHTML(n)+'"></label>').join("");
     applyInlineStyles($("fields"));
     $("preview").value=p.prompt;showDialog($("promptDialog"));
    }
    $("categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)selectCategory(b.dataset.category)});
    $("audiences").addEventListener("click",e=>{const b=e.target.closest("[data-audience]");if(b){state.audience=b.dataset.audience;render();root.querySelector('[data-audience="'+state.audience+'"]')?.focus()}});
    $("search").addEventListener("input",e=>{state.query=e.target.value;render()});
    $("clearSearch").addEventListener("click",()=>{state.query="";$("search").value="";render();$("search").focus()});
    $("cards").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.open)openPrompt(b.dataset.open);if(b.dataset.save)toggleSave(b.dataset.save);if(b.dataset.copy){const p=prompts.find(p=>p.id===b.dataset.copy);if(p)copy(p.prompt)}if(b.id==="resetFilters"){state.category="All prompts";state.audience="All audiences";state.query="";$("search").value="";render();$("search").focus()}});
    $("fields").addEventListener("input",updatePreview);
    $("resetPrompt").addEventListener("click",()=>{$("fields").querySelectorAll("input").forEach(el=>el.value="");updatePreview()});
    $("copyCustom").addEventListener("click",()=>copy($("preview").value));
    $("preview").addEventListener("input",()=>$("copyStatus").textContent="");
    $("guideButton").addEventListener("click",()=>showDialog($("guideDialog")));$("guideSide").addEventListener("click",()=>showDialog($("guideDialog")));
    root.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeDialog($(b.dataset.close))));
    for(const dlg of root.querySelectorAll("dialog"))dlg.addEventListener("click",e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(dlg)}});
    $("totalCount").textContent=prompts.length;render();

      root.dataset.tdxCopilotInitialized = "true";
      root.dataset.tdxCopilotStatus = "ready";
      console.info(PREFIX, "Ready — " + prompts.length + " prompts loaded (v" + VERSION + ").");
      return true;
    } catch (error) {
      root.dataset.tdxCopilotStatus = "error";
      console.error(PREFIX, "Initialization failed:", error);
      return false;
    }
  }

  /* Startup: wait for a parsed document and a stable catalogue.
     Keep checking briefly in case the KB replaces article markup. */
  let startupTimer = null;
  let discoveryObserver = null;
  let discoveryTimer = null;

  function stopDiscovery() {
    if (discoveryObserver) discoveryObserver.disconnect();
    discoveryObserver = null;
    if (discoveryTimer !== null) clearTimeout(discoveryTimer);
    discoveryTimer = null;
  }

  function start() {
    if (document.readyState === "loading" || startupTimer !== null) return;

    // Do not assume any particular TeamDynamix route or URL pattern.
    // If the article is not present yet, watch briefly for its unique markup.
    if (!document.querySelector("." + ROOT_CLASS) && !findCatalogue()) {
      if (!discoveryObserver && typeof MutationObserver !== "undefined") {
        discoveryObserver = new MutationObserver(function () {
          if (document.querySelector("." + ROOT_CLASS) || findCatalogue()) {
            start();
          }
        });
        discoveryObserver.observe(document.documentElement, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["class"]
        });
        discoveryTimer = setTimeout(stopDiscovery, 60000);
      }
      return;
    }

    stopDiscovery();
    console.warn(PREFIX, "Application marker detected; waiting for stable catalogue.");

    let previousTable = null;
    let previousSignature = "";
    let attemptedRoot = null;
    let attemptedTable = null;
    let lastObservation = "";
    let mountedRoot = null;
    let mountedTable = null;
    let mountedCards = null;
    const deadline = Date.now() + 60000;

    function check() {
      const root = document.querySelector("." + ROOT_CLASS);
      const table = findCatalogue();

      const cards = root && root.querySelector("#cards");
      const mounted = Boolean(root && table &&
        root.dataset.tdxCopilotInitialized === "true" &&
        cards && root.querySelector("#search") &&
        root.querySelector("#promptDialog"));

      const observation = "wrapper=" + Boolean(root) +
        ", catalogue=" + Boolean(table) +
        ", rows=" + (table ? table.rows.length : 0) +
        ", mounted=" + mounted;
      if ((root || table) && observation !== lastObservation) {
        console.warn(PREFIX, observation);
        lastObservation = observation;
      }

      // A host-page refresh can replace the children of the SAME wrapper
      // while leaving the old initialization marker behind.
      const replaced = mountedRoot && root === mountedRoot &&
        (table !== mountedTable || cards !== mountedCards || !mounted);

      if (replaced) {
        console.warn(PREFIX, "Article content replaced; rebuilding.");
        delete root.dataset.tdxCopilotInitialized;
        attemptedRoot = null;
        attemptedTable = null;
        mountedRoot = null;
        mountedTable = null;
        mountedCards = null;
        previousTable = null;
        previousSignature = "";
        if (table && root.contains(table)) {
          // Remove stale generated controls before fresh event binding.
          root.replaceChildren(table);
        }
      }

      if (!table) {
        previousTable = null;
        previousSignature = "";
        attemptedRoot = null;
        attemptedTable = null;
      } else if (!mounted || replaced) {
        const signature = table.rows.length + ":" + table.textContent;
        if (table === previousTable && signature === previousSignature) {
          if (attemptedRoot !== root || attemptedTable !== table) {
            attemptedRoot = root;
            attemptedTable = table;
            if (initialize()) {
              mountedRoot = document.querySelector("." + ROOT_CLASS);
              mountedTable = table;
              mountedCards = mountedRoot && mountedRoot.querySelector("#cards");
            }
          }
        }
        previousTable = table;
        previousSignature = signature;
      } else {
        mountedRoot = root;
        mountedTable = table;
        mountedCards = cards;
      }

      if (Date.now() >= deadline) {
        clearInterval(startupTimer);
        startupTimer = null;
        if (root && root.dataset.tdxCopilotInitialized !== "true" &&
            root.dataset.tdxCopilotStatus !== "error") {
          root.dataset.tdxCopilotStatus = "waiting-timeout";
          console.warn(PREFIX, "Timed out waiting for the article catalogue.");
        }
      }
    }

    startupTimer = setInterval(check, 500);
    check();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

  // Handle native browser navigation, including back/forward cache restores.
  window.addEventListener("load", start, { once: true });
  window.addEventListener("pageshow", start);
})();

// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, n = {
	version: "1.13.0",
	description: "Folder-driven Form implementation using declarative event bindings, control identification, and DOM traversal"
}, r = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonToDom ??= {}, globalThis.ks.jsonToDom.form ??= {}, globalThis.ks.jsonToDom.form.class = {
		meta: n,
		Form: e
	});
}, i = {
	version: "42.1.4",
	name: "json-to-dom"
}, a = (e) => {
	e && (globalThis.ks ??= {}, globalThis.ks.jsonToDom = {
		meta: i,
		appendToDom: e
	});
}, o = {
	version: "1.13.1",
	description: "JSON-to-DOM engine powered by decoupled external-action traversal engine"
}, s = (e) => {
	if (typeof globalThis > "u" || typeof e != "function") return;
	globalThis.ks ??= {};
	let t = {
		meta: o,
		buildSpecElement: e
	};
	globalThis.ks["json-to-tag"] = t, globalThis.ks.jsonToTag = t;
}, c = ({ inItems: e, inFunc: t }) => {
	let n = e, r = t;
	return Array.isArray(n) ? n.map((e) => u({
		inSpec: e,
		inFunc: r
	})).flat(Infinity).filter(Boolean) : [];
}, l = ({ inSpec: e, inFunc: t }) => {
	let n = e, r = t;
	if (!n || typeof n != "object" || Array.isArray(n)) return null;
	let i = typeof r == "function" ? r(n) : null;
	if (Array.isArray(n.children)) {
		let e = c({
			inItems: n.children,
			inFunc: r
		});
		if (i && typeof i.append == "function" && Array.isArray(e)) {
			let t = e.filter(Boolean);
			t.length && i.append(...t);
		}
	}
	return i;
}, u = ({ inSpec: e, inFunc: t }) => {
	let n = e, r = t;
	return n == null ? null : typeof Node < "u" && n instanceof Node ? n : Array.isArray(n) ? c({
		inItems: n,
		inFunc: r
	}) : typeof n == "object" ? l({
		inSpec: n,
		inFunc: r
	}) : typeof n == "string" || typeof n == "number" ? typeof document < "u" ? document.createTextNode(String(n)) : String(n) : null;
}, d = "http://www.w3.org/2000/svg", f = /* @__PURE__ */ new Set(/* @__PURE__ */ "svg.path.symbol.use.g.circle.ellipse.rect.line.polyline.polygon.text.tspan.defs.clippath.mask.pattern.marker.lineargradient.radialgradient.stop.image.filter.fegaussianblur.femerge.femergenode".split(".")), p = ({ inTagName: e }) => {
	let t = e?.toLowerCase();
	if (!t) return null;
	if (t === "checkbox") {
		let e = document.createElement("input");
		return e.type = "checkbox", e;
	}
	return f.has(t) ? document.createElementNS(d, t) : document.createElement(t);
}, m = ({ inElement: e, inTextContent: t }) => (!e || t == null || (e.textContent = t), e), ee = ({ inElement: e, inProperties: t }) => (e && t && typeof t == "object" && Object.assign(e, t), e), h = "http://www.w3.org/1999/xlink", te = ({ inElement: e, inAttributes: t }) => {
	let n = e, r = t;
	if (!n || !r || typeof r != "object") return n;
	let i = typeof SVGElement < "u" ? n instanceof SVGElement : n.namespaceURI === "http://www.w3.org/2000/svg";
	return Object.entries(r).forEach(([e, t]) => {
		if (e === "class") i ? n.setAttribute("class", String(t)) : n.className = t;
		else if (e === "xlink:href" || e === "href") {
			if (t != null) {
				let e = String(t);
				if (i) try {
					n.setAttributeNS(h, "href", e);
				} catch {}
				n.setAttribute("href", e), n.setAttribute("xlink:href", e);
			}
		} else typeof t == "boolean" ? t ? n.setAttribute(e, "") : n.removeAttribute(e) : t != null && n.setAttribute(e, String(t));
	}), n;
}, ne = ({ inElement: e, inClassList: t }) => {
	if (!e || !t) return e;
	let n = typeof t == "string" ? t.split(/\s+/).filter(Boolean) : Array.isArray(t) ? t.filter((e) => typeof e == "string" && e.trim()) : [];
	return n.length && e.classList.add(...n), e;
}, g = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e) || !e.tagName) return null;
	let t = p({ inTagName: e.tagName });
	return t ? (m({
		inElement: t,
		inTextContent: e.textContent,
		inTagName: e.tagName
	}), ee({
		inElement: t,
		inProperties: e.properties
	}), te({
		inElement: t,
		inAttributes: e.attributes
	}), ne({
		inElement: t,
		inClassList: e.classList
	}), t) : null;
}, re = (e = {}) => u({
	inSpec: e?.spec ?? e?.inSpec ?? e,
	inFunc: g
});
s(re);
// node_modules/spec-to-dom/src/v2/register/meta.js
var _ = {
	version: "2.1.1",
	name: "spec-to-dom"
}, v = (e) => {
	e && (globalThis.ks ??= {}, globalThis.ks.specToDom = {
		meta: _,
		appendToDom: e
	});
}, y = ({ buildSpec: e, targetHtmlId: t, appendPosition: n, showLog: r }) => {
	let i = e, a = t, o = n, s = r;
	s && console.log("renderToDom 1 (content):", i);
	let c = document.getElementById(a);
	return c ? (Array.isArray(i) || i instanceof NodeList || i instanceof HTMLCollection ? o === "prepend" ? c.prepend(...i) : c.append(...i) : o === "prepend" ? c.prepend(i) : (c.innerHTML = "", c.append(i)), s && console.log("renderToDom 2 (mounted):", c), c) : null;
};
v(y);
// node_modules/@keshavsoft/json-to-dom/src/v42/index.js
var ie = ({ jsonSpec: e, targetHtmlId: t, appendPosition: n, showLog: r }) => y({
	buildSpec: re(e),
	targetHtmlId: t,
	appendPosition: n,
	showLog: r
});
a(ie);
// node_modules/json-renderers-build-form/src/v10/registerGlobal/meta.js
var ae = {
	name: "json-renderers-build-form",
	version: "1.10.1"
}, oe = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.build ??= {}, globalThis.ks.jsonRenderers.build.form = {
		meta: ae,
		render: e
	});
}, se = {
	table: {
		headerOnly: {
			baseFromSpec: "tableHeaderOnly",
			instructions: ["buildColgroup", "buildHeader"],
			"instructions-type": [{
				type: "single",
				key: "buildColgroup"
			}, {
				type: "single",
				key: "buildHeader"
			}]
		},
		simple: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		withFooter: {
			baseFromSpec: "tableWithFooter",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildFooter",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildFooter"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		bodyOnly: {
			baseFromSpec: "tableBodyOnly",
			instructions: ["buildBody"],
			"instructions-type": [{
				type: "single",
				key: "buildBody"
			}]
		},
		simpleSortable: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeaderClickable",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeaderClickable"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		full: {
			baseFromSpec: "tableWithFooter",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody",
				"buildFooter",
				"set-search",
				"search-show-label",
				"search-show-helper",
				"search-show-input",
				"set-serial",
				"serial-show-serial",
				"options-show-button",
				"options-show-edit-button"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				},
				{
					type: "single",
					key: "buildFooter"
				},
				{
					type: "single",
					key: "set-search"
				},
				{
					type: "single",
					key: "search-show-label"
				},
				{
					type: "single",
					key: "search-show-helper"
				},
				{
					type: "single",
					key: "search-show-input"
				},
				{
					type: "multi",
					key: "set-serial"
				},
				{
					type: "single",
					key: "serial-show-serial"
				},
				{
					type: "multi",
					key: "options-show-button"
				},
				{
					type: "multi",
					key: "options-show-edit-button"
				}
			]
		}
	},
	select: { simple: {
		baseFromSpec: "selectBase",
		instructions: ["buildSelectWithOptions"],
		"instructions-type": [{
			type: "single",
			key: "buildSelectWithOptions"
		}]
	} },
	dataList: { simple: {
		baseFromSpec: "dataListSimple",
		instructions: ["buildDataListWithOptions"],
		"instructions-type": [{
			type: "single",
			key: "buildDataListWithOptions"
		}]
	} },
	selectOptionsOnly: { simple: {
		baseFromSpec: "selectOptionsOnlyBase",
		instructions: ["buildOptionsArray"],
		"instructions-type": [{
			type: "single",
			key: "buildOptionsArray"
		}]
	} },
	searchInput: { simple: {
		baseFromSpec: "searchInputBase",
		instructions: [],
		"instructions-type": []
	} },
	form: { simple: {
		baseFromSpec: "formSimple",
		instructions: ["buildFormField"],
		"instructions-type": [{
			type: "single",
			key: "buildFormField"
		}]
	} },
	accordion: {
		simple: {
			baseFromSpec: "accordionSimple",
			instructions: ["buildAccordionItems"],
			"instructions-type": [{
				type: "single",
				key: "buildAccordionItems"
			}]
		},
		flush: {
			baseFromSpec: "accordionFlush",
			instructions: ["buildAccordionItems"],
			"instructions-type": [{
				type: "single",
				key: "buildAccordionItems"
			}]
		}
	},
	card: {
		simple: {
			baseFromSpec: "cardSimple",
			instructions: ["buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardBody"
			}]
		},
		withHeader: {
			baseFromSpec: "cardWithHeader",
			instructions: ["buildCardHeader", "buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardHeader"
			}, {
				type: "single",
				key: "buildCardBody"
			}]
		},
		withFooter: {
			baseFromSpec: "cardWithFooter",
			instructions: [
				"buildCardHeader",
				"buildCardBody",
				"buildCardFooter"
			],
			"instructions-type": [{
				type: "multi",
				key: "card-with-footer"
			}]
		},
		imageTop: {
			baseFromSpec: "cardImageTop",
			instructions: ["buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardBody"
			}]
		}
	},
	list: {
		simple: {
			baseFromSpec: "listSimple",
			instructions: ["buildListItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListItems"
			}]
		},
		group: {
			baseFromSpec: "listGroup",
			instructions: ["buildListGroupItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListGroupItems"
			}]
		},
		ordered: {
			baseFromSpec: "listOrdered",
			instructions: ["buildListGroupItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListGroupItems"
			}]
		}
	},
	menu: {
		simple: {
			baseFromSpec: "menuSimple",
			instructions: ["buildMenuItems"],
			"instructions-type": [{
				type: "single",
				key: "buildMenuItems"
			}]
		},
		cards: {
			baseFromSpec: "menuCardsBase",
			instructions: ["buildMenuCards"],
			"instructions-type": [{
				type: "single",
				key: "buildMenuCards"
			}]
		}
	}
}, ce = {
	name: "declarative-definitions",
	version: "1.6.1"
}, le = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.definitions = {
		meta: ce,
		data: e
	});
}, ue = se;
le(se);
var de = {
	buildHeader: {
		tagName: "th",
		textContent: "${columnName}",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: { width: "${width}" }
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-column": "${columnName}",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{
				tagName: "span",
				textContent: "${columnName}"
			}, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				placeholder: "enter ${columnName}",
				name: "${columnName}",
				id: "${columnName}",
				list: "${columnName}",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		textContent: "${rowValue}",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		textContent: "${columnName}",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "${agg:count}",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		textContent: "${rowValue}",
		attributes: { value: "${rowValue}" }
	},
	buildSelect: {
		tagName: "select",
		attributes: {
			id: "${columnName}",
			name: "${columnName}",
			"data-name": "${columnName}",
			class: "form-select shadow-sm mb-3"
		},
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {
			id: "${columnName}",
			"data-name": "${columnName}"
		},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${columnName}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold text-capitalize"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "${columnName}",
				name: "${columnName}",
				placeholder: "Enter ${columnName}...",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				for: "${id}",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				placeholder: "${placeholder}",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: {
				class: "accordion-header",
				id: "heading-${id}"
			},
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"data-bs-target": "#collapse-${id}",
					"aria-expanded": "false",
					"aria-controls": "collapse-${id}"
				},
				textContent: "${title}"
			}]
		}, {
			tagName: "div",
			attributes: {
				id: "collapse-${id}",
				class: "accordion-collapse collapse",
				"aria-labelledby": "heading-${id}",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" },
				textContent: "${content}"
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				src: "${imageSrc}",
				alt: "${imageAlt}",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" },
			textContent: "${title}"
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" },
			textContent: "${text}"
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" },
		textContent: "${headerTitle}"
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" },
		textContent: "${footerText}"
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		},
		textContent: "${text}"
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{
			tagName: "span",
			textContent: "${text}"
		}, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" },
			textContent: "${badge}"
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: {
				class: "nav-link text-dark fw-medium",
				href: "${href}"
			},
			textContent: "${text}"
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" },
						textContent: "${title}"
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" },
						textContent: "${description}"
					},
					{
						tagName: "a",
						attributes: {
							class: "btn btn-outline-primary btn-sm mt-3",
							href: "${href}"
						},
						textContent: "${actionText}"
					}
				]
			}]
		}]
	}
}, b = {
	name: "declarative-spec",
	version: "1.4.1"
}, fe = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec = {
		meta: b,
		data: e
	});
}, x = de;
fe(de);
// node_modules/declarative-instructions-single/src/v5/index.js
var pe = {
	"options-search": {
		narration: "Insert the search toolbar frame before the table when a search feature is enabled.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "unshift",
			jsonPath: "$.base.children"
		},
		sourcePath: null,
		templateKey: "searchToolbar",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
	},
	"options-search-showLabel": {
		narration: "Insert the search label into its configured slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchLabel",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'table-title']"
	},
	"options-search-showHelper": {
		narration: "Insert the search helper text into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchHelper",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'search-feedback']"
	},
	"options-search-showInput": {
		narration: "Insert the search input into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchInput",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'tableSearch']"
	},
	buildHeaderClickable: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "tableHeaderClickable",
		func: "fromCollection"
	},
	buildColgroup: {
		narration: "Build column widths",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-colgroup'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildColGroup",
		func: "fromCollection"
	},
	buildHeader: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildHeader",
		func: "fromCollection"
	},
	buildFooter: {
		type: "single",
		narration: "Build table footer",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-footer-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFooter",
		func: "fromCollection"
	},
	buildBody: {
		type: "rowOnColumn",
		narration: "Build table body",
		sourcePath: {
			rows: "$.data.data",
			columns: "$.data.columns"
		},
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-body'].children" },
		templateKey: {
			rowKey: "buildBodyTr",
			columnKey: "buildBodyCell"
		},
		func: "rowOnColumn"
	},
	buildFormField: {
		type: "single",
		narration: "Build form fields from columns",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'form-body'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFormField",
		func: "fromCollection"
	},
	buildSelectWithOptions: {
		type: "columnOnRow",
		narration: "Build selects with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildSelect",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildSelectOptions: {
		type: "single",
		narration: "Build select options",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildOptionsArray: {
		type: "single",
		narration: "Build options array",
		destinationPath: { jsonPath: "$.base" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildDataListWithOptions: {
		type: "columnOnRow",
		narration: "Build datalists with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildDataList",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildAccordionItems: {
		type: "single",
		narration: "Build accordion items from array",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildAccordionItem",
		func: "fromCollection"
	},
	buildCardBody: {
		type: "single",
		narration: "Build card body content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardBodyTemplate",
		func: "applyTemplate"
	},
	buildCardHeader: {
		type: "single",
		narration: "Build card header content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardHeaderTemplate",
		func: "applyTemplate"
	},
	buildCardFooter: {
		type: "single",
		narration: "Build card footer content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardFooterTemplate",
		func: "applyTemplate"
	},
	buildListItems: {
		type: "single",
		narration: "Build simple list items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListItemTemplate",
		func: "fromCollection"
	},
	buildListGroupItems: {
		type: "single",
		narration: "Build list-group items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListGroupItemTemplate",
		func: "fromCollection"
	},
	buildMenuItems: {
		type: "single",
		narration: "Build navigation menu items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuItemTemplate",
		func: "fromCollection"
	},
	buildMenuCards: {
		type: "single",
		narration: "Build menu cards grid",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuCardItemTemplate",
		func: "fromCollection"
	}
}, me = (e) => typeof e == "object" && !!e && !Array.isArray(e), he = (e, t) => {
	if (!me(e)) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) n[r] = S(t, i);
	return n;
}, ge = (e, t) => {
	let n = structuredClone(e);
	if (Array.isArray(n)) return n.map((e) => S(t, e));
}, _e = (e, t, n) => {
	if (e === "${agg:count}" && "rowData" in t) {
		if (Array.isArray(t?.rowData)) return t?.rowData.length;
	} else if (e === "${rowValue}" && "rowData" in t) return t?.rowData;
	else return e.replace(/\$\{(\w+)\}/g, (e, n) => t[n] === void 0 ? e : t[n]);
}, ve = (e, t) => _e(e, t), ye = (e, t, n) => {
	if (n && console.log("inElement : ", e), n && console.log("inTemplate : ", t), t == null) throw TypeError("inTemplate is required");
	if (typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError("inElement must be an object");
	return !0;
}, be = {
	name: "json-transformer-funcs-primitive",
	version: "1.9.1"
}, xe = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.primitive = {
		meta: be,
		applyTemplate: e
	});
}, S = (e, t, n) => {
	let r = e, i = t;
	ye(r, i, n);
	let a = structuredClone(i);
	return typeof a == "string" ? _e(a, r) : (typeof a != "object" || !a || ("textContent" in a && (a.textContent = ve(a?.textContent, r)), "attributes" in a && (a.attributes = he(a?.attributes, r)), "children" in a && (a.children = ge(a?.children, r))), a);
};
xe(S);
// node_modules/json-transformer-funcs-one-dimension/src/v9/guard/index.js
var Se = (e, t) => {
	if (!Array.isArray(e)) throw TypeError("inSource must be an Array");
	if (e.length === 0) throw Error("inSource cannot be empty");
	for (let t = 0; t < e.length; t++) if (!e[t] || typeof e[t] != "object") throw TypeError(`inSource[${t}] must be an object`);
	if (!t || typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	return !0;
}, Ce = {
	name: "json-transformer-funcs-one-dimension",
	version: "1.9.1"
}, we = (e, t) => {
	if (typeof globalThis < "u") return globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.oneDimension = {
		meta: Ce,
		individualTemplate: e,
		template: t
	}, globalThis.ks.transformer.funcs.oneDimension;
}, Te = (e, t) => {
	let n = e, r = t;
	return Se(n, r), n.map((e) => S(e, r));
};
we((e, t) => {
	let n = e;
	return Se(n, t), n.map((e) => S(e, e[t]));
}, Te);
// node_modules/json-transformer-funcs-two-dimensions/src/v10/index.js
var Ee = ({ outer: e = [], outerSpec: t, getInner: n, innerSpec: r } = {}) => e.map((e) => {
	let i = S(e, t), a = n ? n(e) : [];
	return i.children = a.length > 0 ? Te(a, r) : [], i;
}), De = ({ columns: e = [], data: t = [], columnSpec: n, rowSpec: r } = {}) => Ee({
	outer: Array.isArray(t) ? t : t?.data ?? t?.rows ?? [],
	outerSpec: r,
	innerSpec: n,
	getInner: (t) => e.map((e) => ({
		...e,
		rowValue: t[e.columnName]
	}))
}), Oe = ({ columns: e = [], data: t = [], rows: n, columnSpec: r, rowSpec: i } = {}) => {
	let a = n ?? (Array.isArray(t) ? t : t?.data ?? t?.rows ?? []);
	return Ee({
		outer: e,
		outerSpec: r,
		innerSpec: i,
		getInner: (e) => Array.isArray(e.options) && e.options.length > 0 ? e.options.map((e) => typeof e == "object" ? e : { rowValue: e }) : a.map((t) => ({
			...t,
			rowValue: t[e.columnName] ?? t.value ?? t
		}))
	});
}, ke = Object.defineProperty, Ae = Object.getOwnPropertySymbols, je = Object.prototype.hasOwnProperty, Me = Object.prototype.propertyIsEnumerable, Ne = Math.pow, Pe = (e, t, n) => t in e ? ke(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Fe = (e, t) => {
	for (var n in t ||= {}) je.call(t, n) && Pe(e, n, t[n]);
	if (Ae) for (var n of Ae(t)) Me.call(t, n) && Pe(e, n, t[n]);
	return e;
}, Ie = class extends Error {
	constructor(e, t, n) {
		super(n), this.name = "JSONPathSyntaxError", this.line = e, this.charPositionInLine = t, this.msg = n;
	}
}, C = class extends Error {
	constructor() {
		super(...arguments), this.name = "JSONPathLimitError";
	}
}, w = () => void 0, Le = (e, t, n, r) => {
	if (r(), typeof e == "string" && typeof t == "string" && e.length === t.length && r(e.length), e === t) return !0;
	if (e === null || t === null || e === void 0 || t === void 0 || typeof e != typeof t || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e) && Array.isArray(t)) {
		let r = D(e);
		return r === D(t) && (n.push({
			x: e,
			y: t,
			keys: null,
			length: r,
			i: 0
		}), !0);
	}
	if (typeof e == "object" && typeof t == "object") {
		let i = E(e), a = E(t);
		return r(i.length + a.length), i.length === a.length && (n.push({
			x: e,
			y: t,
			keys: i,
			length: i.length,
			i: 0
		}), !0);
	}
	return !1;
}, Re = (e, t, n = w) => {
	let r = [];
	if (!Le(e, t, r, n)) return !1;
	for (; r.length > 0;) {
		let e = r[r.length - 1];
		if (e.i >= e.length) r.pop();
		else if (e.keys === null) {
			let t = e.i++;
			if (!Le(ze(e.x, t), ze(e.y, t), r, n)) return !1;
		} else {
			let t = e.i++, i = e.keys[t], a = e.x, o = e.y;
			if (n(i.length), !T(o, i) || !T(a, i)) return !1;
			let s = a[i];
			if (!T(o, i) || !Le(s, o[i], r, n)) return !1;
		}
	}
	return !0;
}, T = (e, t) => Object.prototype.hasOwnProperty.call(e, t), ze = (e, t) => T(e, t) ? e[t] : void 0, Be = 16383, Ve = 1e3, E = (e) => {
	let t = Object.keys(e);
	for (let e of t) if (e.length > Ve) throw new C(`Member name too long (maximum ${Ve} characters)`);
	return t;
}, D = (e) => {
	let t = e.length;
	if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) throw TypeError("Invalid array length");
	return t;
}, He = (e) => e instanceof RangeError && /call stack/i.test(e.message), O = (e) => Array.isArray(e), Ue = (e) => e instanceof RangeError && /Invalid (string|array|typed array) length|maximum size exceeded/i.test(e.message), k = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && Object.getPrototypeOf(t) === null;
}, A = (e) => typeof e == "number", j = (e) => typeof e == "string", We = (e) => e === void 0, M = (e) => e !== void 0;
function Ge(e) {
	if (!e || e.length === 0) return null;
	let t = null;
	for (let n = e.length - 1; n >= 0; n--) t = {
		type: "subscript",
		value: e[n],
		next: t
	};
	return t;
}
function Ke(e) {
	return e.type === "root" || e.type === "current" || e.type === "functionCall" || e.type === "value" && (e.subtype === "boolean" || e.subtype === "null");
}
function qe(e, t, n) {
	return t.reduce((e, t) => n(e, t), e);
}
var Je = class extends SyntaxError {
	constructor(e, t, n, r) {
		super(e), this.expected = t, this.found = n, this.location = r, this.name = "SyntaxError";
	}
	format(e) {
		let t = "Error: " + this.message;
		if (this.location) {
			let n = null, r = e.find((e) => e.source === this.location.source);
			r && (n = r.text.split(/\r\n|\n|\r/g));
			let i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, o = this.location.source + ":" + a.line + ":" + a.column;
			if (n) {
				let e = this.location.end, r = "".padEnd(a.line.toString().length, " "), s = n[i.line - 1], c = (i.line === e.line ? e.column : s.length + 1) - i.column || 1;
				t += "\n --> " + o + "\n" + r + " |\n" + a.line + " | " + s + "\n" + r + " | " + "".padEnd(i.column - 1, " ") + "".padEnd(c, "^");
			} else t += "\n at " + o;
		}
		return t;
	}
	static buildMessage(e, t) {
		function n(e) {
			return e.codePointAt(0).toString(16).toUpperCase();
		}
		let r = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? /* @__PURE__ */ RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
		function i(e) {
			return r ? e.replace(r, (e) => "\\u{" + n(e) + "}") : e;
		}
		function a(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		function o(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		let s = {
			literal(e) {
				return "\"" + a(e.text) + "\"";
			},
			class(e) {
				let t = e.parts.map((e) => Array.isArray(e) ? o(e[0]) + "-" + o(e[1]) : o(e));
				return "[" + (e.inverted ? "^" : "") + t.join("") + "]" + (e.unicode ? "u" : "");
			},
			any() {
				return "any character";
			},
			end() {
				return "end of input";
			},
			other(e) {
				return e.description;
			}
		};
		function c(e) {
			return s[e.type](e);
		}
		function l(e) {
			let t = e.map(c);
			if (t.sort(), t.length > 0) {
				let e = 1;
				for (let n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[e] = t[n], e++);
				t.length = e;
			}
			switch (t.length) {
				case 1: return t[0];
				case 2: return t[0] + " or " + t[1];
				default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
			}
		}
		function u(e) {
			return e ? "\"" + a(e) + "\"" : "end of input";
		}
		return "Expected " + l(e) + " but " + u(t) + " found.";
	}
};
function Ye(e, t) {
	t = t === void 0 ? {} : t;
	let n = {}, r = t.grammarSource, i = { jsonpath: Rr }, a = Rr, o = "length", s = "count", c = "match", l = "search", u = "value", d = "subsetof", f = "anyof", p = "noneof", m = "sizeof", ee = "size", h = "empty", te = "true", ne = "false", g = "null", re = /^[,\]]/, _ = /^[+\-]/, v = /^[*\/]/, y = /^[a-zA-Z_]/, ie = /^[\x80-\uFFFF_]/, ae = /^[a-zA-Z0-9_]/, oe = /^[0-9@$\-]/, se = /^[^\/\\]/, ce = /^[gimsuy]/, le = /^[a-zA-Z_\x80-\uD7FF\uE000-\uFFFF]/, ue = /^[\uD800-\uDBFF]/, de = /^[\uDC00-\uDFFF]/, b = /^[0-9]/, fe = /^[1-9]/, x = /^[eE]/, pe = /^["\\]/, me = /^['\\]/, he = /^[ -\uD7FF\uE000-\uFFFF]/, ge = /^[dD]/, _e = /^[89abAB]/, ve = /^[c-fC-F]/, ye = /^[0-9a-fA-F]/, be = /^[ \t\n\r]/, xe = J([",", "]"], !1, !1, !1), S = q("length", !1), Se = q("count", !1), Ce = q("match", !1), we = q("search", !1), Te = q("value", !1), Ee = J(["+", "-"], !1, !1, !1), De = J(["*", "/"], !1, !1, !1), Oe = Nr("string"), ke = J([
		["a", "z"],
		["A", "Z"],
		"_"
	], !1, !1, !1), Ae = J([["", "￿"], "_"], !1, !1, !1), je = J([
		["a", "z"],
		["A", "Z"],
		["0", "9"],
		"_"
	], !1, !1, !1), Me = q("-", !1), Ne = J([
		["0", "9"],
		"@",
		"$",
		"-"
	], !1, !1, !1), Pe = q("$", !1), Fe = q("@", !1), Ie = q("..", !1), C = q(".", !1), w = q("*", !1), Le = q("&&", !1), Re = q("||", !1), T = q("!", !1), ze = q("==", !1), Be = q("!=", !1), Ve = q(">=", !1), E = q(">", !1), D = q("<=", !1), He = q("<", !1), O = q("=~", !1), Ue = q("in", !1), k = q("nin", !1), A = q("subsetof", !1), j = q("anyof", !1), We = q("noneof", !1), M = q("sizeof", !1), Ye = q("size", !1), Xe = q("empty", !1), Ze = q("true", !1), N = q("false", !1), Qe = q("null", !1), $e = q("{", !1), et = q("}", !1), tt = q("[", !1), nt = q("]", !1), rt = q(":", !1), it = q(",", !1), at = q("(", !1), ot = q(")", !1), st = q("?", !1), ct = Nr("regex"), lt = q("/", !1), ut = J(["/", "\\"], !0, !1, !1), P = q("\\", !1), dt = jr(), ft = J([
		"g",
		"i",
		"m",
		"s",
		"u",
		"y"
	], !1, !1, !1), pt = J([
		["a", "z"],
		["A", "Z"],
		"_",
		["", "퟿"],
		["", "￿"]
	], !1, !1, !1), mt = J([["\ud800", "\udbff"]], !1, !1, !1), ht = J([["\udc00", "\udfff"]], !1, !1, !1), F = J([["0", "9"]], !1, !1, !1), gt = Nr("number"), I = q("0", !1), _t = J([["1", "9"]], !1, !1, !1), vt = Nr("integer"), yt = J(["e", "E"], !1, !1, !1), bt = q("\"", !1), xt = q("'", !1), St = J(["\"", "\\"], !1, !1, !1), Ct = J(["'", "\\"], !1, !1, !1), wt = J([[" ", "퟿"], ["", "￿"]], !1, !1, !1), Tt = q("b", !1), Et = q("f", !1), Dt = q("n", !1), Ot = q("r", !1), kt = q("t", !1), At = q("u", !1), jt = J(["d", "D"], !1, !1, !1), Mt = J([
		"8",
		"9",
		"a",
		"b",
		"A",
		"B"
	], !1, !1, !1), Nt = q("\\u", !1), Pt = J([["c", "f"], ["C", "F"]], !1, !1, !1), Ft = J([
		["0", "9"],
		["a", "f"],
		["A", "F"]
	], !1, !1, !1), L = J([
		" ",
		"	",
		"\n",
		"\r"
	], !1, !1, !1);
	function It(e) {
		return {
			type: "root",
			next: Ge(e)
		};
	}
	function Lt(e) {
		return e.map((e) => e[1]);
	}
	function Rt(e) {
		return {
			type: "dot",
			value: e
		};
	}
	function zt(e) {
		return e;
	}
	function Bt(e) {
		return {
			type: "dotdot",
			value: e
		};
	}
	function Vt() {
		return { type: "wildcard" };
	}
	function Ht(e) {
		return {
			type: "identifier",
			value: e
		};
	}
	function Ut() {
		return { type: "wildcard" };
	}
	function Wt(e) {
		return {
			type: "identifier",
			value: e
		};
	}
	function Gt(e) {
		return e;
	}
	function Kt(e) {
		return e;
	}
	function qt(e, t) {
		return t.length > 0 ? {
			type: "bracketExpression",
			value: {
				type: "unions",
				values: [e, ...t.map((e) => e[3])]
			}
		} : {
			type: e.type === "numericLiteral" || e.type === "stringLiteral" || e.type === "identifier" ? "bracketMember" : "bracketExpression",
			value: e
		};
	}
	function Jt(e) {
		return {
			type: "filterExpression",
			value: e
		};
	}
	function Yt(e) {
		return {
			type: "filterExpression",
			value: e
		};
	}
	function Xt(e, t) {
		return qe(e, t, (e, t) => ({
			type: "logicalExpression",
			operator: "or",
			left: e,
			right: t[3]
		}));
	}
	function Zt(e, t) {
		return qe(e, t, (e, t) => ({
			type: "logicalExpression",
			operator: "and",
			left: e,
			right: t[3]
		}));
	}
	function Qt(e) {
		return {
			type: "notExpression",
			value: e
		};
	}
	function $t(e) {
		return {
			type: "notExpression",
			value: e
		};
	}
	function en(e, t) {
		return t !== null || Ke(e);
	}
	function tn(e, t) {
		if (t === null) return e;
		let n = t[1];
		return n.operator === "reg" ? {
			type: "comparator",
			operator: "reg",
			left: e,
			right: n.right
		} : n.operator === "empty" ? {
			type: "comparator",
			operator: "empty",
			left: e,
			right: null
		} : {
			type: "comparator",
			operator: n.operator,
			left: e,
			right: n.right
		};
	}
	function nn(e, t) {
		return {
			operator: e,
			right: t
		};
	}
	function rn(e) {
		return {
			operator: "reg",
			right: e
		};
	}
	function an() {
		return { operator: "empty" };
	}
	function on() {
		return "eq";
	}
	function sn() {
		return "ne";
	}
	function cn() {
		return "le";
	}
	function ln() {
		return "lt";
	}
	function un() {
		return "ge";
	}
	function dn() {
		return "gt";
	}
	function fn() {
		return "in";
	}
	function pn() {
		return "nin";
	}
	function mn() {
		return "subsetof";
	}
	function hn() {
		return "anyof";
	}
	function R() {
		return "noneof";
	}
	function gn() {
		return "sizeof";
	}
	function _n() {
		return "size";
	}
	function vn(e) {
		return {
			type: "groupExpression",
			value: e
		};
	}
	function yn() {
		return {
			type: "value",
			value: !0,
			subtype: "boolean"
		};
	}
	function bn() {
		return {
			type: "value",
			value: !1,
			subtype: "boolean"
		};
	}
	function xn() {
		return {
			type: "value",
			value: null,
			subtype: "null"
		};
	}
	function Sn(e, t) {
		return {
			type: "functionCall",
			name: e,
			args: t || []
		};
	}
	function Cn() {
		return "length";
	}
	function wn() {
		return "count";
	}
	function Tn() {
		return "match";
	}
	function En() {
		return "search";
	}
	function Dn() {
		return "value";
	}
	function On(e, t) {
		return [e, ...t.map((e) => e[3])];
	}
	function z(e, t) {
		return t.length === 0 ? e : qe(e, t, (e, t) => ({
			type: "operation",
			operator: t[1] === "+" ? "plus" : "minus",
			left: e,
			right: t[3]
		}));
	}
	function kn(e, t) {
		return t.length === 0 ? e : qe(e, t, (e, t) => ({
			type: "operation",
			operator: t[1] === "*" ? "multi" : "div",
			left: e,
			right: t[3]
		}));
	}
	function An(e) {
		return {
			type: "groupOperation",
			value: e
		};
	}
	function jn(e) {
		return {
			type: "root",
			next: Ge(e)
		};
	}
	function Mn(e) {
		return {
			type: "current",
			next: Ge(e)
		};
	}
	function Nn(e, t, n) {
		return {
			type: "slices",
			start: e === null ? null : e[0],
			end: t === null ? null : t[0],
			step: n ? n[2] === null ? null : n[2] : null
		};
	}
	function Pn() {
		return { type: "wildcard" };
	}
	function Fn(e) {
		return {
			type: "numericLiteral",
			value: e
		};
	}
	function In(e) {
		return {
			type: "stringLiteral",
			value: _a(e)
		};
	}
	function Ln(e) {
		return {
			type: "identifier",
			value: e
		};
	}
	function Rn(e, t) {
		return {
			type: "value",
			subtype: "regex",
			value: e,
			opts: t || ""
		};
	}
	function zn(e) {
		return {
			type: "value",
			subtype: "string",
			value: e
		};
	}
	function Bn(e) {
		return {
			type: "value",
			subtype: "number",
			value: e
		};
	}
	function Vn() {
		return {
			type: "value",
			value: !0,
			subtype: "boolean"
		};
	}
	function Hn() {
		return {
			type: "value",
			value: !1,
			subtype: "boolean"
		};
	}
	function Un() {
		return {
			type: "value",
			value: null,
			subtype: "null"
		};
	}
	function Wn(e) {
		return e;
	}
	function Gn(e) {
		for (let [t] of e || []) _a(t);
		return {
			type: "value",
			subtype: "object",
			value: Object.fromEntries(e || [])
		};
	}
	function Kn(e, t) {
		return [e, ...t.map((e) => e[3])];
	}
	function qn(e, t) {
		return [e, t.value];
	}
	function Jn(e) {
		return {
			type: "value",
			subtype: "array",
			value: e || []
		};
	}
	function Yn(e, t) {
		return [e.value, ...t.map((e) => e[3].value)];
	}
	function Xn(e) {
		return _a(e);
	}
	function Zn(e) {
		return _a(e);
	}
	function Qn() {
		return "true";
	}
	function $n() {
		return "false";
	}
	function er() {
		return "null";
	}
	function tr(e) {
		return _a(e);
	}
	function nr() {
		return "true";
	}
	function rr() {
		return "false";
	}
	function ir() {
		return "null";
	}
	function ar(e) {
		return "/" + e.map((e) => Array.isArray(e) ? e.join("") : e).join("") + "/";
	}
	function or(e) {
		return e.join("");
	}
	function sr(e, t) {
		let n = parseFloat(kr());
		return !e && !t && (n < -9007199254740991 || n > 9007199254740991) && K("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), n;
	}
	function cr() {
		let e = parseInt(kr(), 10);
		return (e < -9007199254740991 || e > 9007199254740991) && K("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), e;
	}
	function lr(e) {
		return e.join("");
	}
	function ur(e) {
		return e.join("");
	}
	function dr(e) {
		return e;
	}
	function fr() {
		return "\"";
	}
	function pr(e) {
		return e;
	}
	function mr(e) {
		return e;
	}
	function hr() {
		return "'";
	}
	function gr(e) {
		return e;
	}
	function _r() {
		return "\\";
	}
	function vr() {
		return "/";
	}
	function yr() {
		return "\b";
	}
	function br() {
		return "\f";
	}
	function xr() {
		return "\n";
	}
	function Sr() {
		return "\r";
	}
	function Cr() {
		return "	";
	}
	function wr(e, t) {
		return String.fromCharCode(parseInt(e, 16), parseInt(t, 16));
	}
	function Tr(e) {
		let t = parseInt(e, 16);
		return t >= 55296 && t <= 57343;
	}
	function Er(e) {
		return String.fromCharCode(parseInt(e, 16));
	}
	let B = t.peg$currPos | 0, V = B, H = [{
		line: 1,
		column: 1
	}], U = B, Dr = t.peg$maxFailExpected || [], W = t.peg$silentFails | 0, Or = /* @__PURE__ */ new Map(), G;
	if (t.startRule) {
		if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
		a = i[t.startRule];
	}
	function kr() {
		return e.substring(V, B);
	}
	function K(e, t) {
		throw t = t === void 0 ? Fr(V, B) : t, Ir(e, t);
	}
	function Ar(t = B) {
		let n = e.codePointAt(t);
		return n === void 0 ? "" : String.fromCodePoint(n);
	}
	function q(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function J(e, t, n, r) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n,
			unicode: r
		};
	}
	function jr() {
		return { type: "any" };
	}
	function Mr() {
		return { type: "end" };
	}
	function Nr(e) {
		return {
			type: "other",
			description: e
		};
	}
	function Pr(t) {
		let n = H[t], r;
		if (n) return n;
		if (t >= H.length) r = H.length - 1;
		else for (r = t; !H[--r];);
		for (n = H[r], n = {
			line: n.line,
			column: n.column
		}; r < t;) e.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
		return H[t] = n, n;
	}
	function Fr(e, t, n) {
		let i = Pr(e), a = Pr(t), o = {
			source: r,
			start: {
				offset: e,
				line: i.line,
				column: i.column
			},
			end: {
				offset: t,
				line: a.line,
				column: a.column
			}
		};
		return n && r && typeof r.offset == "function" && (o.start = r.offset(o.start), o.end = r.offset(o.end)), o;
	}
	function Y(e) {
		B < U || (B > U && (U = B, Dr = []), Dr.push(e));
	}
	function Ir(e, t) {
		return new Je(e, null, null, t);
	}
	function Lr(e, t, n) {
		return new Je(Je.buildMessage(e, t), e, t, n);
	}
	function Rr() {
		let e, t, r, i;
		return e = B, t = Si(), t === n ? (B = e, e = n) : (r = zr(), i = ga(), i === n ? (B = e, e = n) : (V = e, e = It(r))), e;
	}
	function zr() {
		let e, t, r, i, a;
		for (e = B, t = [], r = B, i = $(), a = Br(), a === n ? (B = r, r = n) : (i = [i, a], r = i); r !== n;) t.push(r), r = B, i = $(), a = Br(), a === n ? (B = r, r = n) : (i = [i, a], r = i);
		return V = e, t = Lt(t), e = t, e;
	}
	function Br() {
		let e;
		return e = Hr(), e === n && (e = Vr()), e;
	}
	function Vr() {
		let e, t, r;
		return e = B, t = Ti(), t === n ? (B = e, e = n) : (r = Ur(), r === n ? (B = e, e = n) : (V = e, e = Rt(r))), e === n && (e = B, t = Gr(), t !== n && (V = e, t = zt(t)), e = t), e;
	}
	function Hr() {
		let e, t, r;
		return e = B, t = wi(), t === n ? (B = e, e = n) : (r = Wr(), r === n ? (B = e, e = n) : (V = e, e = Bt(r))), e;
	}
	function Ur() {
		let e, t;
		return e = B, t = Ei(), t !== n && (V = e, t = Vt()), e = t, e === n && (e = B, t = xi(), t !== n && (V = e, t = Ht(t)), e = t), e;
	}
	function Wr() {
		let e, t;
		return e = B, t = Ei(), t !== n && (V = e, t = Ut()), e = t, e === n && (e = B, t = xi(), t !== n && (V = e, t = Wt(t)), e = t, e === n && (e = B, t = Gr(), t !== n && (V = e, t = Gt(t)), e = t)), e;
	}
	function Gr() {
		let e, t, r, i;
		return e = B, t = Xi(), t === n ? (B = e, e = n) : ($(), r = Kr(), r === n ? (B = e, e = n) : ($(), i = Zi(), i === n ? (B = e, e = n) : (V = e, e = Kt(r)))), e;
	}
	function Kr() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = ui(), t !== n) {
			for (r = [], i = B, a = $(), o = X(), o === n ? (B = i, i = n) : (s = $(), c = ui(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = X(), o === n ? (B = i, i = n) : (s = $(), c = ui(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = qt(t, r);
		} else B = e, e = n;
		return e;
	}
	function qr() {
		let t, r, i, a, o, s, c, l, u;
		return t = B, r = ta(), r === n ? (B = t, t = n) : ($(), i = $i(), i === n ? (B = t, t = n) : ($(), a = Jr(), a === n ? (B = t, t = n) : ($(), o = ea(), o === n ? (B = t, t = n) : (s = B, W++, c = B, l = $(), u = e.charAt(B), re.test(u) ? B++ : (u = n, W === 0 && Y(xe)), u === n ? (B = c, c = n) : (l = [l, u], c = l), W--, c === n ? s = n : (B = s, s = void 0), s === n ? (B = t, t = n) : (V = t, t = Jt(a)))))), t === n && (t = B, r = ta(), r === n ? (B = t, t = n) : ($(), i = Jr(), i === n ? (B = t, t = n) : (V = t, t = Yt(i)))), t;
	}
	function Jr() {
		let e, t, r, i, a, o, s, c, l = B * 91 + 10, u = Or.get(l);
		if (u) return B = u.nextPos, u.result;
		if (e = B, t = Yr(), t !== n) {
			for (r = [], i = B, a = $(), o = Oi(), o === n ? (B = i, i = n) : (s = $(), c = Yr(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = Oi(), o === n ? (B = i, i = n) : (s = $(), c = Yr(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Xt(t, r);
		} else B = e, e = n;
		return Or.set(l, {
			nextPos: B,
			result: e
		}), e;
	}
	function Yr() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = Xr(), t !== n) {
			for (r = [], i = B, a = $(), o = Di(), o === n ? (B = i, i = n) : (s = $(), c = Xr(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = Di(), o === n ? (B = i, i = n) : (s = $(), c = Xr(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Zt(t, r);
		} else B = e, e = n;
		return e;
	}
	function Xr() {
		let e, t, r, i, a;
		return e = B, t = ki(), t === n ? (B = e, e = n) : ($(), r = $i(), r === n ? (B = e, e = n) : ($(), i = Jr(), i === n ? (B = e, e = n) : ($(), a = ea(), a === n ? (B = e, e = n) : (V = e, e = Qt(i))))), e === n && (e = B, t = ki(), t === n ? (B = e, e = n) : ($(), r = ei(), r === n ? (B = e, e = n) : (V = e, e = $t(r))), e === n && (e = Zr())), e;
	}
	function Zr() {
		let e, t, r, i, a;
		return e = B, t = ai(), t === n ? (B = e, e = n) : (r = B, i = $(), a = Qr(), a === n ? (B = r, r = n) : (i = [i, a], r = i), r === n && (r = null), V = B, i = en(t, r), i = i ? void 0 : n, i === n ? (B = e, e = n) : (V = e, e = tn(t, r))), e === n && (e = ei()), e;
	}
	function Qr() {
		let e, t, r;
		return e = B, t = $r(), t === n ? (B = e, e = n) : ($(), r = ai(), r === n ? (B = e, e = n) : (V = e, e = nn(t, r))), e === n && (e = B, t = Ii(), t === n ? (B = e, e = n) : ($(), r = di(), r === n ? (B = e, e = n) : (V = e, e = rn(r))), e === n && (e = B, t = Wi(), t !== n && (V = e, t = an()), e = t)), e;
	}
	function $r() {
		let e, t;
		return e = B, t = Ai(), t !== n && (V = e, t = on()), e = t, e === n && (e = B, t = ji(), t !== n && (V = e, t = sn()), e = t, e === n && (e = B, t = Pi(), t !== n && (V = e, t = cn()), e = t, e === n && (e = B, t = Fi(), t !== n && (V = e, t = ln()), e = t, e === n && (e = B, t = Mi(), t !== n && (V = e, t = un()), e = t, e === n && (e = B, t = Ni(), t !== n && (V = e, t = dn()), e = t, e === n && (e = B, t = Li(), t !== n && (V = e, t = fn()), e = t, e === n && (e = B, t = Ri(), t !== n && (V = e, t = pn()), e = t, e === n && (e = B, t = zi(), t !== n && (V = e, t = mn()), e = t, e === n && (e = B, t = Bi(), t !== n && (V = e, t = hn()), e = t, e === n && (e = B, t = Vi(), t !== n && (V = e, t = R()), e = t, e === n && (e = B, t = Hi(), t !== n && (V = e, t = gn()), e = t, e === n && (e = B, t = Ui(), t !== n && (V = e, t = _n()), e = t)))))))))))), e;
	}
	function ei() {
		let e, t, r, i;
		return e = B, t = $i(), t === n ? (B = e, e = n) : ($(), r = Jr(), r === n ? (B = e, e = n) : ($(), i = ea(), i === n ? (B = e, e = n) : (V = e, e = vn(r)))), e === n && (e = ti(), e === n && (e = ci(), e === n && (e = B, t = Gi(), t !== n && (V = e, t = yn()), e = t, e === n && (e = B, t = Ki(), t !== n && (V = e, t = bn()), e = t, e === n && (e = B, t = qi(), t !== n && (V = e, t = xn()), e = t))))), e;
	}
	function ti() {
		let e, t, r, i, a;
		return e = B, t = ni(), t === n ? (B = e, e = n) : (r = $i(), r === n ? (B = e, e = n) : ($(), i = ri(), i === n && (i = null), $(), a = ea(), a === n ? (B = e, e = n) : (V = e, e = Sn(t, i)))), e;
	}
	function ni() {
		let t, r;
		return t = B, e.substr(B, 6) === o ? (r = o, B += 6) : (r = n, W === 0 && Y(S)), r !== n && (V = t, r = Cn()), t = r, t === n && (t = B, e.substr(B, 5) === s ? (r = s, B += 5) : (r = n, W === 0 && Y(Se)), r !== n && (V = t, r = wn()), t = r, t === n && (t = B, e.substr(B, 5) === c ? (r = c, B += 5) : (r = n, W === 0 && Y(Ce)), r !== n && (V = t, r = Tn()), t = r, t === n && (t = B, e.substr(B, 6) === l ? (r = l, B += 6) : (r = n, W === 0 && Y(we)), r !== n && (V = t, r = En()), t = r, t === n && (t = B, e.substr(B, 5) === u ? (r = u, B += 5) : (r = n, W === 0 && Y(Te)), r !== n && (V = t, r = Dn()), t = r)))), t;
	}
	function ri() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = ii(), t !== n) {
			for (r = [], i = B, a = $(), o = X(), o === n ? (B = i, i = n) : (s = $(), c = ii(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = X(), o === n ? (B = i, i = n) : (s = $(), c = ii(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = On(t, r);
		} else B = e, e = n;
		return e;
	}
	function ii() {
		let e;
		return e = ai(), e === n && (e = pi()), e;
	}
	function ai() {
		let t, r, i, a, o, s, c, l, u = B * 91 + 21, d = Or.get(u);
		if (d) return B = d.nextPos, d.result;
		if (t = B, r = oi(), r !== n) {
			for (i = [], a = B, o = $(), s = e.charAt(B), _.test(s) ? B++ : (s = n, W === 0 && Y(Ee)), s === n ? (B = a, a = n) : (c = $(), l = oi(), l === n ? (B = a, a = n) : (o = [
				o,
				s,
				c,
				l
			], a = o)); a !== n;) i.push(a), a = B, o = $(), s = e.charAt(B), _.test(s) ? B++ : (s = n, W === 0 && Y(Ee)), s === n ? (B = a, a = n) : (c = $(), l = oi(), l === n ? (B = a, a = n) : (o = [
				o,
				s,
				c,
				l
			], a = o));
			V = t, t = z(r, i);
		} else B = t, t = n;
		return Or.set(u, {
			nextPos: B,
			result: t
		}), t;
	}
	function oi() {
		let t, r, i, a, o, s, c, l;
		if (t = B, r = si(), r !== n) {
			for (i = [], a = B, o = $(), s = e.charAt(B), v.test(s) ? B++ : (s = n, W === 0 && Y(De)), s === n ? (B = a, a = n) : (c = $(), l = si(), l === n ? (B = a, a = n) : (o = [
				o,
				s,
				c,
				l
			], a = o)); a !== n;) i.push(a), a = B, o = $(), s = e.charAt(B), v.test(s) ? B++ : (s = n, W === 0 && Y(De)), s === n ? (B = a, a = n) : (c = $(), l = si(), l === n ? (B = a, a = n) : (o = [
				o,
				s,
				c,
				l
			], a = o));
			V = t, t = kn(r, i);
		} else B = t, t = n;
		return t;
	}
	function si() {
		let e, t, r, i;
		return e = B, t = $i(), t === n ? (B = e, e = n) : ($(), r = ai(), r === n ? (B = e, e = n) : ($(), i = ea(), i === n ? (B = e, e = n) : (V = e, e = An(r)))), e === n && (e = ti(), e === n && (e = fi(), e === n && (e = ci()))), e;
	}
	function ci() {
		let e, t, r;
		return e = B, t = Si(), t === n ? (B = e, e = n) : (r = zr(), r === n ? (B = e, e = n) : (V = e, e = jn(r))), e === n && (e = B, t = Ci(), t === n ? (B = e, e = n) : (r = zr(), r === n ? (B = e, e = n) : (V = e, e = Mn(r)))), e;
	}
	function li() {
		let e, t, r, i, a, o, s, c, l;
		return e = B, t = B, r = la(), r === n ? (B = t, t = n) : (i = $(), r = [r, i], t = r), t === n && (t = null), r = Qi(), r === n ? (B = e, e = n) : (i = $(), a = B, o = la(), o === n ? (B = a, a = n) : (s = $(), o = [o, s], a = o), a === n && (a = null), o = B, s = Qi(), s === n ? (B = o, o = n) : (c = $(), l = la(), l === n && (l = null), s = [
			s,
			c,
			l
		], o = s), o === n && (o = null), V = e, e = Nn(t, a, o)), e;
	}
	function ui() {
		let e, t;
		return e = qr(), e === n && (e = li(), e === n && (e = B, t = Ei(), t !== n && (V = e, t = Pn()), e = t, e === n && (e = B, t = la(), t !== n && (V = e, t = Fn(t)), e = t, e === n && (e = B, t = da(), t !== n && (V = e, t = In(t)), e = t, e === n && (e = B, t = yi(), t !== n && (V = e, t = Ln(t)), e = t))))), e;
	}
	function di() {
		let e, t, r;
		return e = B, t = na(), t === n ? (B = e, e = n) : (r = ra(), V = e, e = Rn(t, r)), e;
	}
	function fi() {
		let e, t;
		return e = B, t = pi(), t !== n && (V = e, t = zn(t)), e = t, e === n && (e = B, t = sa(), t !== n && (V = e, t = Bn(t)), e = t, e === n && (e = mi(), e === n && (e = _i(), e === n && (e = B, t = Gi(), t !== n && (V = e, t = Vn()), e = t, e === n && (e = B, t = Ki(), t !== n && (V = e, t = Hn()), e = t, e === n && (e = B, t = qi(), t !== n && (V = e, t = Un()), e = t)))))), e;
	}
	function pi() {
		let e, t;
		return W++, e = B, t = da(), t !== n && (V = e, t = Wn(t)), e = t, W--, e === n && (t = n, W === 0 && Y(Oe)), e;
	}
	function mi() {
		let e, t, r, i;
		return e = B, t = Ji(), t === n ? (B = e, e = n) : ($(), r = hi(), r === n && (r = null), $(), i = Yi(), i === n ? (B = e, e = n) : (V = e, e = Gn(r))), e;
	}
	function hi() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = gi(), t !== n) {
			for (r = [], i = B, a = $(), o = X(), o === n ? (B = i, i = n) : (s = $(), c = gi(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = X(), o === n ? (B = i, i = n) : (s = $(), c = gi(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Kn(t, r);
		} else B = e, e = n;
		return e;
	}
	function gi() {
		let e, t, r, i;
		return e = B, t = da(), t === n ? (B = e, e = n) : ($(), r = Qi(), r === n ? (B = e, e = n) : ($(), i = fi(), i === n ? (B = e, e = n) : (V = e, e = qn(t, i)))), e;
	}
	function _i() {
		let e, t, r, i;
		return e = B, t = Xi(), t === n ? (B = e, e = n) : ($(), r = vi(), r === n && (r = null), $(), i = Zi(), i === n ? (B = e, e = n) : (V = e, e = Jn(r))), e;
	}
	function vi() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = fi(), t !== n) {
			for (r = [], i = B, a = $(), o = X(), o === n ? (B = i, i = n) : (s = $(), c = fi(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = X(), o === n ? (B = i, i = n) : (s = $(), c = fi(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Yn(t, r);
		} else B = e, e = n;
		return e;
	}
	function yi() {
		let t, r, i, a, o, s;
		if (t = B, r = B, i = B, a = e.charAt(B), y.test(a) ? B++ : (a = n, W === 0 && Y(ke)), a !== n) {
			for (o = [], s = bi(); s !== n;) o.push(s), s = bi();
			a = [a, o], i = a;
		} else B = i, i = n;
		if (r = i === n ? i : e.substring(r, B), r !== n && (V = t, r = Xn(r)), t = r, t === n) {
			if (t = B, r = B, i = [], a = e.charAt(B), ie.test(a) ? B++ : (a = n, W === 0 && Y(Ae)), a !== n) for (; a !== n;) i.push(a), a = e.charAt(B), ie.test(a) ? B++ : (a = n, W === 0 && Y(Ae));
			else i = n;
			r = i === n ? i : e.substring(r, B), r !== n && (V = t, r = Zn(r)), t = r, t === n && (t = B, r = Gi(), r !== n && (V = t, r = Qn()), t = r, t === n && (t = B, r = Ki(), r !== n && (V = t, r = $n()), t = r, t === n && (t = B, r = qi(), r !== n && (V = t, r = er()), t = r)));
		}
		return t;
	}
	function bi() {
		let t, r, i, a;
		return t = e.charAt(B), ae.test(t) ? B++ : (t = n, W === 0 && Y(je)), t === n && (t = B, e.charCodeAt(B) === 45 ? (r = "-", B++) : (r = n, W === 0 && Y(Me)), r === n ? (B = t, t = n) : (i = B, W++, a = e.charAt(B), oe.test(a) ? B++ : (a = n, W === 0 && Y(Ne)), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r))), t;
	}
	function xi() {
		let e, t;
		return e = B, t = ia(), t !== n && (V = e, t = tr(t)), e = t, e === n && (e = B, t = Gi(), t !== n && (V = e, t = nr()), e = t, e === n && (e = B, t = Ki(), t !== n && (V = e, t = rr()), e = t, e === n && (e = B, t = qi(), t !== n && (V = e, t = ir()), e = t))), e;
	}
	function Si() {
		let t;
		return e.charCodeAt(B) === 36 ? (t = "$", B++) : (t = n, W === 0 && Y(Pe)), t;
	}
	function Ci() {
		let t;
		return e.charCodeAt(B) === 64 ? (t = "@", B++) : (t = n, W === 0 && Y(Fe)), t;
	}
	function wi() {
		let t;
		return e.substr(B, 2) === ".." ? (t = "..", B += 2) : (t = n, W === 0 && Y(Ie)), t;
	}
	function Ti() {
		let t;
		return e.charCodeAt(B) === 46 ? (t = ".", B++) : (t = n, W === 0 && Y(C)), t;
	}
	function Ei() {
		let t;
		return e.charCodeAt(B) === 42 ? (t = "*", B++) : (t = n, W === 0 && Y(w)), t;
	}
	function Di() {
		let t;
		return e.substr(B, 2) === "&&" ? (t = "&&", B += 2) : (t = n, W === 0 && Y(Le)), t;
	}
	function Oi() {
		let t;
		return e.substr(B, 2) === "||" ? (t = "||", B += 2) : (t = n, W === 0 && Y(Re)), t;
	}
	function ki() {
		let t;
		return e.charCodeAt(B) === 33 ? (t = "!", B++) : (t = n, W === 0 && Y(T)), t;
	}
	function Ai() {
		let t;
		return e.substr(B, 2) === "==" ? (t = "==", B += 2) : (t = n, W === 0 && Y(ze)), t;
	}
	function ji() {
		let t;
		return e.substr(B, 2) === "!=" ? (t = "!=", B += 2) : (t = n, W === 0 && Y(Be)), t;
	}
	function Mi() {
		let t;
		return e.substr(B, 2) === ">=" ? (t = ">=", B += 2) : (t = n, W === 0 && Y(Ve)), t;
	}
	function Ni() {
		let t;
		return e.charCodeAt(B) === 62 ? (t = ">", B++) : (t = n, W === 0 && Y(E)), t;
	}
	function Pi() {
		let t;
		return e.substr(B, 2) === "<=" ? (t = "<=", B += 2) : (t = n, W === 0 && Y(D)), t;
	}
	function Fi() {
		let t;
		return e.charCodeAt(B) === 60 ? (t = "<", B++) : (t = n, W === 0 && Y(He)), t;
	}
	function Ii() {
		let t;
		return e.substr(B, 2) === "=~" ? (t = "=~", B += 2) : (t = n, W === 0 && Y(O)), t;
	}
	function Li() {
		let t, r, i, a;
		return t = B, e.substr(B, 2) === "in" ? (r = "in", B += 2) : (r = n, W === 0 && Y(Ue)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Ri() {
		let t, r, i, a;
		return t = B, e.substr(B, 3) === "nin" ? (r = "nin", B += 3) : (r = n, W === 0 && Y(k)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function zi() {
		let t, r, i, a;
		return t = B, e.substr(B, 8) === d ? (r = d, B += 8) : (r = n, W === 0 && Y(A)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Bi() {
		let t, r, i, a;
		return t = B, e.substr(B, 5) === f ? (r = f, B += 5) : (r = n, W === 0 && Y(j)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Vi() {
		let t, r, i, a;
		return t = B, e.substr(B, 6) === p ? (r = p, B += 6) : (r = n, W === 0 && Y(We)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Hi() {
		let t, r, i, a;
		return t = B, e.substr(B, 6) === m ? (r = m, B += 6) : (r = n, W === 0 && Y(M)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Ui() {
		let t, r, i, a;
		return t = B, e.substr(B, 4) === ee ? (r = ee, B += 4) : (r = n, W === 0 && Y(Ye)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Wi() {
		let t, r, i, a;
		return t = B, e.substr(B, 5) === h ? (r = h, B += 5) : (r = n, W === 0 && Y(Xe)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Gi() {
		let t, r, i, a;
		return t = B, e.substr(B, 4) === te ? (r = te, B += 4) : (r = n, W === 0 && Y(Ze)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Ki() {
		let t, r, i, a;
		return t = B, e.substr(B, 5) === ne ? (r = ne, B += 5) : (r = n, W === 0 && Y(N)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function qi() {
		let t, r, i, a;
		return t = B, e.substr(B, 4) === g ? (r = g, B += 4) : (r = n, W === 0 && Y(Qe)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Ji() {
		let t;
		return e.charCodeAt(B) === 123 ? (t = "{", B++) : (t = n, W === 0 && Y($e)), t;
	}
	function Yi() {
		let t;
		return e.charCodeAt(B) === 125 ? (t = "}", B++) : (t = n, W === 0 && Y(et)), t;
	}
	function Xi() {
		let t;
		return e.charCodeAt(B) === 91 ? (t = "[", B++) : (t = n, W === 0 && Y(tt)), t;
	}
	function Zi() {
		let t;
		return e.charCodeAt(B) === 93 ? (t = "]", B++) : (t = n, W === 0 && Y(nt)), t;
	}
	function Qi() {
		let t;
		return e.charCodeAt(B) === 58 ? (t = ":", B++) : (t = n, W === 0 && Y(rt)), t;
	}
	function X() {
		let t;
		return e.charCodeAt(B) === 44 ? (t = ",", B++) : (t = n, W === 0 && Y(it)), t;
	}
	function $i() {
		let t;
		return e.charCodeAt(B) === 40 ? (t = "(", B++) : (t = n, W === 0 && Y(at)), t;
	}
	function ea() {
		let t;
		return e.charCodeAt(B) === 41 ? (t = ")", B++) : (t = n, W === 0 && Y(ot)), t;
	}
	function ta() {
		let t;
		return e.charCodeAt(B) === 63 ? (t = "?", B++) : (t = n, W === 0 && Y(st)), t;
	}
	function na() {
		let t, r, i, a, o, s;
		if (W++, t = B, e.charCodeAt(B) === 47 ? (r = "/", B++) : (r = n, W === 0 && Y(lt)), r !== n) {
			for (i = [], a = e.charAt(B), se.test(a) ? B++ : (a = n, W === 0 && Y(ut)), a === n && (a = B, e.charCodeAt(B) === 92 ? (o = "\\", B++) : (o = n, W === 0 && Y(P)), o === n ? (B = a, a = n) : (e.length > B ? (s = e.charAt(B), B++) : (s = n, W === 0 && Y(dt)), s === n ? (B = a, a = n) : (o = [o, s], a = o))); a !== n;) i.push(a), a = e.charAt(B), se.test(a) ? B++ : (a = n, W === 0 && Y(ut)), a === n && (a = B, e.charCodeAt(B) === 92 ? (o = "\\", B++) : (o = n, W === 0 && Y(P)), o === n ? (B = a, a = n) : (e.length > B ? (s = e.charAt(B), B++) : (s = n, W === 0 && Y(dt)), s === n ? (B = a, a = n) : (o = [o, s], a = o)));
			e.charCodeAt(B) === 47 ? (a = "/", B++) : (a = n, W === 0 && Y(lt)), a === n ? (B = t, t = n) : (V = t, t = ar(i));
		} else B = t, t = n;
		return W--, t === n && (r = n, W === 0 && Y(ct)), t;
	}
	function ra() {
		let t, r, i;
		for (t = B, r = [], i = e.charAt(B), ce.test(i) ? B++ : (i = n, W === 0 && Y(ft)); i !== n;) r.push(i), i = e.charAt(B), ce.test(i) ? B++ : (i = n, W === 0 && Y(ft));
		return V = t, r = or(r), t = r, t;
	}
	function ia() {
		let t, r, i, a, o;
		if (t = B, r = B, i = aa(), i !== n) {
			for (a = [], o = oa(); o !== n;) a.push(o), o = oa();
			i = [i, a], r = i;
		} else B = r, r = n;
		return t = r === n ? r : e.substring(t, B), t;
	}
	function aa() {
		let t, r, i;
		return t = e.charAt(B), le.test(t) ? B++ : (t = n, W === 0 && Y(pt)), t === n && (t = B, r = e.charAt(B), ue.test(r) ? B++ : (r = n, W === 0 && Y(mt)), r === n ? (B = t, t = n) : (i = e.charAt(B), de.test(i) ? B++ : (i = n, W === 0 && Y(ht)), i === n ? (B = t, t = n) : (r = [r, i], t = r))), t;
	}
	function oa() {
		let t;
		return t = aa(), t === n && (t = e.charAt(B), b.test(t) ? B++ : (t = n, W === 0 && Y(F))), t;
	}
	function sa() {
		let t, r, i, a, o, s, c;
		if (W++, t = B, e.charCodeAt(B) === 45 ? (r = "-", B++) : (r = n, W === 0 && Y(Me)), r === n && (r = null), i = ca(), i !== n) {
			if (a = B, e.charCodeAt(B) === 46 ? (o = ".", B++) : (o = n, W === 0 && Y(C)), o !== n) {
				if (s = [], c = e.charAt(B), b.test(c) ? B++ : (c = n, W === 0 && Y(F)), c !== n) for (; c !== n;) s.push(c), c = e.charAt(B), b.test(c) ? B++ : (c = n, W === 0 && Y(F));
				else s = n;
				s === n ? (B = a, a = n) : (o = [o, s], a = o);
			} else B = a, a = n;
			a === n && (a = null), o = ua(), o === n && (o = null), V = t, t = sr(a, o);
		} else B = t, t = n;
		return W--, t === n && (r = n, W === 0 && Y(gt)), t;
	}
	function ca() {
		let t, r, i, a;
		if (e.charCodeAt(B) === 48 ? (t = "0", B++) : (t = n, W === 0 && Y(I)), t === n) {
			if (t = B, r = e.charAt(B), fe.test(r) ? B++ : (r = n, W === 0 && Y(_t)), r !== n) {
				for (i = [], a = e.charAt(B), b.test(a) ? B++ : (a = n, W === 0 && Y(F)); a !== n;) i.push(a), a = e.charAt(B), b.test(a) ? B++ : (a = n, W === 0 && Y(F));
				r = [r, i], t = r;
			} else B = t, t = n;
		}
		return t;
	}
	function la() {
		let t, r, i, a, o, s;
		if (W++, t = B, e.charCodeAt(B) === 48 ? (r = "0", B++) : (r = n, W === 0 && Y(I)), r === n) {
			if (r = B, e.charCodeAt(B) === 45 ? (i = "-", B++) : (i = n, W === 0 && Y(Me)), i === n && (i = null), a = e.charAt(B), fe.test(a) ? B++ : (a = n, W === 0 && Y(_t)), a !== n) {
				for (o = [], s = e.charAt(B), b.test(s) ? B++ : (s = n, W === 0 && Y(F)); s !== n;) o.push(s), s = e.charAt(B), b.test(s) ? B++ : (s = n, W === 0 && Y(F));
				i = [
					i,
					a,
					o
				], r = i;
			} else B = r, r = n;
		}
		return r !== n && (V = t, r = cr()), t = r, W--, t === n && (r = n, W === 0 && Y(vt)), t;
	}
	function ua() {
		let t, r, i, a, o;
		if (t = B, r = e.charAt(B), x.test(r) ? B++ : (r = n, W === 0 && Y(yt)), r !== n) {
			if (i = e.charAt(B), _.test(i) ? B++ : (i = n, W === 0 && Y(Ee)), i === n && (i = null), a = [], o = e.charAt(B), b.test(o) ? B++ : (o = n, W === 0 && Y(F)), o !== n) for (; o !== n;) a.push(o), o = e.charAt(B), b.test(o) ? B++ : (o = n, W === 0 && Y(F));
			else a = n;
			a === n ? (B = t, t = n) : (r = [
				r,
				i,
				a
			], t = r);
		} else B = t, t = n;
		return t;
	}
	function da() {
		let t, r, i, a;
		if (W++, t = B, e.charCodeAt(B) === 34 ? (r = "\"", B++) : (r = n, W === 0 && Y(bt)), r !== n) {
			for (i = [], a = fa(); a !== n;) i.push(a), a = fa();
			e.charCodeAt(B) === 34 ? (a = "\"", B++) : (a = n, W === 0 && Y(bt)), a === n ? (B = t, t = n) : (V = t, t = lr(i));
		} else B = t, t = n;
		if (t === n) {
			if (t = B, e.charCodeAt(B) === 39 ? (r = "'", B++) : (r = n, W === 0 && Y(xt)), r !== n) {
				for (i = [], a = pa(); a !== n;) i.push(a), a = pa();
				e.charCodeAt(B) === 39 ? (a = "'", B++) : (a = n, W === 0 && Y(xt)), a === n ? (B = t, t = n) : (V = t, t = ur(i));
			} else B = t, t = n;
		}
		return W--, t === n && (r = n, W === 0 && Y(Oe)), t;
	}
	function fa() {
		let t, r, i;
		return t = B, r = B, W++, i = e.charAt(B), pe.test(i) ? B++ : (i = n, W === 0 && Y(St)), W--, i === n ? r = void 0 : (B = r, r = n), r === n ? (B = t, t = n) : (i = ma(), i === n ? (B = t, t = n) : (V = t, t = dr(i))), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r === n ? (B = t, t = n) : (e.charCodeAt(B) === 34 ? (i = "\"", B++) : (i = n, W === 0 && Y(bt)), i === n ? (B = t, t = n) : (V = t, t = fr())), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r === n ? (B = t, t = n) : (i = ha(), i === n ? (B = t, t = n) : (V = t, t = pr(i))))), t;
	}
	function pa() {
		let t, r, i;
		return t = B, r = B, W++, i = e.charAt(B), me.test(i) ? B++ : (i = n, W === 0 && Y(Ct)), W--, i === n ? r = void 0 : (B = r, r = n), r === n ? (B = t, t = n) : (i = ma(), i === n ? (B = t, t = n) : (V = t, t = mr(i))), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r === n ? (B = t, t = n) : (e.charCodeAt(B) === 39 ? (i = "'", B++) : (i = n, W === 0 && Y(xt)), i === n ? (B = t, t = n) : (V = t, t = hr())), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r === n ? (B = t, t = n) : (i = ha(), i === n ? (B = t, t = n) : (V = t, t = gr(i))))), t;
	}
	function ma() {
		let t, r, i, a;
		return t = e.charAt(B), he.test(t) ? B++ : (t = n, W === 0 && Y(wt)), t === n && (t = B, r = B, i = e.charAt(B), ue.test(i) ? B++ : (i = n, W === 0 && Y(mt)), i === n ? (B = r, r = n) : (a = e.charAt(B), de.test(a) ? B++ : (a = n, W === 0 && Y(ht)), a === n ? (B = r, r = n) : (i = [i, a], r = i)), t = r === n ? r : e.substring(t, B)), t;
	}
	function ha() {
		let t, r, i, a, o, s, c, l, u, d;
		return t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r !== n && (V = t, r = _r()), t = r, t === n && (t = B, e.charCodeAt(B) === 47 ? (r = "/", B++) : (r = n, W === 0 && Y(lt)), r !== n && (V = t, r = vr()), t = r, t === n && (t = B, e.charCodeAt(B) === 98 ? (r = "b", B++) : (r = n, W === 0 && Y(Tt)), r !== n && (V = t, r = yr()), t = r, t === n && (t = B, e.charCodeAt(B) === 102 ? (r = "f", B++) : (r = n, W === 0 && Y(Et)), r !== n && (V = t, r = br()), t = r, t === n && (t = B, e.charCodeAt(B) === 110 ? (r = "n", B++) : (r = n, W === 0 && Y(Dt)), r !== n && (V = t, r = xr()), t = r, t === n && (t = B, e.charCodeAt(B) === 114 ? (r = "r", B++) : (r = n, W === 0 && Y(Ot)), r !== n && (V = t, r = Sr()), t = r, t === n && (t = B, e.charCodeAt(B) === 116 ? (r = "t", B++) : (r = n, W === 0 && Y(kt)), r !== n && (V = t, r = Cr()), t = r, t === n && (t = B, e.charCodeAt(B) === 117 ? (r = "u", B++) : (r = n, W === 0 && Y(At)), r === n ? (B = t, t = n) : (i = B, a = B, o = e.charAt(B), ge.test(o) ? B++ : (o = n, W === 0 && Y(jt)), o === n ? (B = a, a = n) : (s = e.charAt(B), _e.test(s) ? B++ : (s = n, W === 0 && Y(Mt)), s === n ? (B = a, a = n) : (c = Z(), c === n ? (B = a, a = n) : (l = Z(), l === n ? (B = a, a = n) : (o = [
			o,
			s,
			c,
			l
		], a = o)))), i = a === n ? a : e.substring(i, B), i === n ? (B = t, t = n) : (e.substr(B, 2) === "\\u" ? (a = "\\u", B += 2) : (a = n, W === 0 && Y(Nt)), a === n ? (B = t, t = n) : (o = B, s = B, c = e.charAt(B), ge.test(c) ? B++ : (c = n, W === 0 && Y(jt)), c === n ? (B = s, s = n) : (l = e.charAt(B), ve.test(l) ? B++ : (l = n, W === 0 && Y(Pt)), l === n ? (B = s, s = n) : (u = Z(), u === n ? (B = s, s = n) : (d = Z(), d === n ? (B = s, s = n) : (c = [
			c,
			l,
			u,
			d
		], s = c)))), o = s === n ? s : e.substring(o, B), o === n ? (B = t, t = n) : (V = t, t = wr(i, o))))), t === n && (t = B, e.charCodeAt(B) === 117 ? (r = "u", B++) : (r = n, W === 0 && Y(At)), r === n ? (B = t, t = n) : (i = B, a = B, o = Z(), o === n ? (B = a, a = n) : (s = Z(), s === n ? (B = a, a = n) : (c = Z(), c === n ? (B = a, a = n) : (l = Z(), l === n ? (B = a, a = n) : (o = [
			o,
			s,
			c,
			l
		], a = o)))), i = a === n ? a : e.substring(i, B), i === n ? (B = t, t = n) : (V = B, a = Tr(i), a = a ? n : void 0, a === n ? (B = t, t = n) : (V = t, t = Er(i)))))))))))), t;
	}
	function Z() {
		let t;
		return t = e.charAt(B), ye.test(t) ? B++ : (t = n, W === 0 && Y(Ft)), t;
	}
	function Q() {
		let t;
		return t = e.charAt(B), ae.test(t) ? B++ : (t = n, W === 0 && Y(je)), t;
	}
	function $() {
		let t, r;
		for (W++, t = [], r = e.charAt(B), be.test(r) ? B++ : (r = n, W === 0 && Y(L)); r !== n;) t.push(r), r = e.charAt(B), be.test(r) ? B++ : (r = n, W === 0 && Y(L));
		return W--, t;
	}
	function ga() {
		let t, r;
		return t = B, W++, e.length > B ? (r = e.charAt(B), B++) : (r = n, W === 0 && Y(dt)), W--, r === n ? t = void 0 : (B = t, t = n), t;
	}
	function _a(e) {
		return e.length > 1e3 && K("Member name too long (maximum 1000 characters)"), e;
	}
	G = a();
	let va = G !== n && B === e.length;
	function ya() {
		throw G !== n && B < e.length && Y(Mr()), Lr(Dr, U < e.length ? Ar(U) : null, U < e.length ? Fr(U, U + 1) : Fr(U, U));
	}
	if (t.peg$library) return {
		peg$result: G,
		peg$currPos: B,
		peg$FAILED: n,
		peg$maxFailExpected: Dr,
		peg$maxFailPos: U,
		peg$success: va,
		peg$throw: va ? void 0 : ya
	};
	if (va) return G;
	ya();
}
var Xe = /* @__PURE__ */ new Set([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge"
]), Ze = {
	length: {
		args: ["value"],
		logical: !1
	},
	count: {
		args: ["nodes"],
		logical: !1
	},
	value: {
		args: ["nodes"],
		logical: !1
	},
	match: {
		args: ["value", "value"],
		logical: !0
	},
	search: {
		args: ["value", "value"],
		logical: !0
	}
}, N = (e) => {
	throw new Ie(1, 1, e);
}, Qe = (e) => e.type === "root" || e.type === "current", $e = (e) => {
	for (let t = e.next; t; t = t.next) {
		let e = t.value;
		if (e.type !== "bracketMember" && (e.type !== "dot" || e.value.type === "wildcard")) return !1;
	}
	return !0;
};
function et(e) {
	let t = [{
		node: e,
		context: "nodes"
	}], n = (e) => {
		for (let n = e.next; n; n = n.next) {
			let e = n.value;
			if (e.type === "dotdot" && (e = e.value), e.type !== "bracketExpression") continue;
			let r = e.value, i = r.type === "unions" ? r.values : [r];
			for (let e of i) e.type === "filterExpression" && t.push({
				node: e.value,
				context: "test"
			});
		}
	};
	for (; t.length > 0;) {
		let { node: e, context: r } = t.pop();
		if (typeof e != "object" || !e) continue;
		let i = e;
		if (Qe(i)) r === "value" && !$e(i) && N("A non-singular query cannot be compared or used as a value: use a name or an index in each segment"), n(i);
		else switch (r === "nodes" && N(`Expected a query, found ${String(i.type)}`), i.type) {
			case "logicalExpression":
			case "notExpression":
			case "groupExpression":
				i.type === "logicalExpression" ? t.push({
					node: i.left,
					context: "test"
				}, {
					node: i.right,
					context: "test"
				}) : t.push({
					node: i.value,
					context: "test"
				});
				break;
			case "comparator": {
				let e = Xe.has(i.operator) ? "value" : "any";
				t.push({
					node: i.left,
					context: e
				}), i.operator !== "reg" && t.push({
					node: i.right,
					context: e
				});
				break;
			}
			case "functionCall": {
				let e = i.name, n = Ze[e], a = i.args;
				a.length !== n.args.length && N(`${e}() takes ${n.args.length} argument${n.args.length > 1 ? "s" : ""}, found ${a.length}`), r === "test" && !n.logical && N(`The result of ${e}() must be compared`), r === "value" && n.logical && N(`The result of ${e}() cannot be compared`), a.forEach((e, r) => t.push({
					node: e,
					context: n.args[r]
				}));
				break;
			}
			case "operation":
				t.push({
					node: i.left,
					context: "value"
				}, {
					node: i.right,
					context: "value"
				});
				break;
			case "groupOperation":
				t.push({
					node: i.value,
					context: r === "any" ? "any" : "value"
				});
				break;
			case "value": r === "test" && N("A literal must be compared");
		}
	}
}
function tt(e) {
	let t;
	try {
		t = Ye(e);
	} catch (e) {
		if (He(e)) throw new Ie(1, 1, "Expression is nested too deeply");
		if (e instanceof RangeError) throw new Ie(1, 1, "Expression is too large to parse");
		if (e && typeof e == "object" && "location" in e && "message" in e) {
			let t = e;
			throw new Ie(t.location.start.line, t.location.start.column, t.message);
		}
		throw e;
	}
	return et(t), t;
}
var nt = /* @__PURE__ */ new Set([
	"(",
	")",
	"*",
	"+",
	"-",
	".",
	"?",
	"[",
	"\\",
	"]",
	"^",
	"n",
	"r",
	"t",
	"{",
	"|",
	"}"
]), rt = /* @__PURE__ */ new Set(/* @__PURE__ */ "L.Ll.Lm.Lo.Lt.Lu.M.Mc.Me.Mn.N.Nd.Nl.No.P.Pc.Pd.Pe.Pf.Pi.Po.Ps.Z.Zl.Zp.Zs.S.Sc.Sk.Sm.So.C.Cc.Cf.Cn.Co".split(".")), it = (e) => e >= 55296 && e <= 56319, at = (e) => e >= 56320 && e <= 57343, ot = (e) => e !== void 0 && e >= "0" && e <= "9", st = (e, t) => {
	let n = e.charCodeAt(t);
	return it(n) && at(e.charCodeAt(t + 1)) ? {
		text: e.slice(t, t + 2),
		length: 2,
		code: (n - 55296) * 1024 + (e.charCodeAt(t + 1) - 56320) + 65536
	} : it(n) || at(n) ? null : {
		text: e[t],
		length: 1,
		code: n
	};
}, ct = (e, t) => {
	let n = e[t + 1];
	return n === void 0 || !nt.has(n) ? null : n === "n" ? {
		text: "\\n",
		length: 2,
		code: 10
	} : n === "r" ? {
		text: "\\r",
		length: 2,
		code: 13
	} : n === "t" ? {
		text: "\\t",
		length: 2,
		code: 9
	} : {
		text: "\\" + n,
		length: 2,
		code: n.charCodeAt(0)
	};
}, lt = (e, t) => {
	if (e[t + 2] !== "{") return null;
	let n = e.indexOf("}", t + 3);
	if (n === -1 || n - (t + 3) > 2) return null;
	let r = e.slice(t + 3, n);
	return rt.has(r) ? {
		text: `\\${e[t + 1]}{${r}}`,
		length: n + 1 - t
	} : null;
}, ut = (e, t) => {
	let n = e[t];
	return n === "\\" ? ct(e, t) : n === void 0 || n === "-" || n === "[" || n === "]" ? null : st(e, t);
}, P = (e, t) => {
	let n = t + 1, r = "[";
	e[n] === "^" && (r += "^", n++);
	let i = !0;
	for (;;) {
		let a = e[n];
		if (a === void 0) return null;
		if (a === "]") return i ? null : {
			text: r + "]",
			length: n + 1 - t
		};
		if (a === "-") {
			if (!i && e[n + 1] !== "]") return null;
			r += "-", n++, i = !1;
			continue;
		}
		if (i = !1, a === "\\" && (e[n + 1] === "p" || e[n + 1] === "P")) {
			let t = lt(e, n);
			if (t === null) return null;
			r += t.text, n += t.length;
			continue;
		}
		let o = ut(e, n);
		if (o === null) return null;
		if (n += o.length, e[n] === "-" && e[n + 1] !== "]") {
			let t = ut(e, n + 1);
			if (t === null || t.code < o.code) return null;
			r += o.text + "-" + t.text, n += 1 + t.length;
		} else r += o.text;
	}
}, dt = (e, t) => {
	let n = t + 1, r = n;
	for (; ot(e[n]);) n++;
	if (n === r) return null;
	if (e[n] === ",") for (n++; ot(e[n]);) n++;
	return e[n] === "}" ? {
		text: e.slice(t, n + 1),
		length: n + 1 - t
	} : null;
}, ft = (e) => {
	let t = e, n = "", r = 0, i = !1, a = 0;
	for (; a < t.length;) {
		let e = t[a];
		switch (e) {
			case "|":
				n += "|", i = !1, a++;
				continue;
			case "(":
				r++, n += "(", i = !1, a++;
				continue;
			case ")":
				if (r === 0) return null;
				r--, n += ")", i = !0, a++;
				continue;
			case "*":
			case "+":
			case "?":
				if (!i) return null;
				n += e, i = !1, a++;
				continue;
			case "{": {
				let e = i ? dt(t, a) : null;
				if (e === null) return null;
				n += e.text, i = !1, a += e.length;
				continue;
			}
			case ".":
				n += ".", a++;
				break;
			case "[": {
				let e = P(t, a);
				if (e === null) return null;
				n += e.text, a += e.length;
				break;
			}
			case "\\":
				if (t[a + 1] === "p" || t[a + 1] === "P") {
					let e = lt(t, a);
					if (e === null) return null;
					n += e.text, a += e.length;
				} else {
					let e = ct(t, a);
					if (e === null) return null;
					n += e.text === "\\-" ? "-" : e.text, a += e.length;
				}
				break;
			case "]":
			case "}": return null;
			default: {
				let e = st(t, a);
				if (e === null) return null;
				n += e.text, a += e.length;
			}
		}
		i = !0;
	}
	return r === 0 ? n : null;
}, pt = 1e3, mt = 1e3, ht = 16, F = /^[dgimsuy]*$/, gt = (e) => {
	let t = 0;
	for (let n = 0; n + 2 < e.length; n++) e[n] === "\\" && (e[n + 1] === "p" || e[n + 1] === "P") && e[n + 2] === "{" && t++;
	return t;
}, I = class extends Error {}, _t = 0, vt = 1, yt = 2, bt = 3, xt = 4, St = 5, Ct = Ne(2, 31) - 1, wt = (e, t) => {
	let n = e.op.length, r = e.scratch ?? {
		clist: new Int32Array(n),
		nlist: new Int32Array(n),
		onList: new Int32Array(n),
		stack: new Int32Array(n),
		atomGen: new Int32Array(e.atoms.length),
		atomHit: new Uint8Array(e.atoms.length),
		gen: 0,
		step: 0
	};
	return e.scratch = void 0, (r.gen > Ct - t - 2 || r.step > Ct - t - 2) && (r.onList.fill(0), r.atomGen.fill(0), r.gen = 0, r.step = 0), r;
}, Tt = /* @__PURE__ */ new Set([
	"^",
	"$",
	"\\",
	".",
	"*",
	"+",
	"?",
	"(",
	")",
	"[",
	"]",
	"{",
	"}",
	"|",
	"/"
]), Et = /^\{(\d+)(?:,(\d*))?\}/, Dt = /^[0-9a-fA-F]{4}/, Ot = /^\(\?([ims]*)(?:-([ims]*))?:/, kt = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, At = class {
	constructor(e, t, n, r = !1) {
		this.src = e, this.unicode = t, this.iregexp = r, this.i = 0, this.mods = {
			i: n.includes("i"),
			m: n.includes("m"),
			s: n.includes("s")
		};
	}
	atom(e, t) {
		return {
			t: "atom",
			src: e,
			literal: t,
			mods: this.mods
		};
	}
	parse() {
		let e = this.parseAlt();
		if (this.i < this.src.length) throw new I("unexpected character");
		return e;
	}
	parseAlt() {
		let e = [this.parseSeq()];
		for (; this.src[this.i] === "|";) this.i++, e.push(this.parseSeq());
		return e.length === 1 ? e[0] : {
			t: "alt",
			alts: e
		};
	}
	parseSeq() {
		let e = [];
		for (; this.i < this.src.length && this.src[this.i] !== "|" && this.src[this.i] !== ")";) e.push(this.parseTerm());
		return e.length === 1 ? e[0] : {
			t: "cat",
			items: e
		};
	}
	parseTerm() {
		let e = this.src[this.i];
		return e === "^" ? (this.i++, {
			t: "bol",
			multiline: this.mods.m
		}) : e === "$" ? (this.i++, {
			t: "eol",
			multiline: this.mods.m
		}) : this.parseQuantifier(this.parseAtom());
	}
	parseAtom() {
		let { src: e } = this, t = this.i, n = e[t];
		if (n === "(") {
			let n = this.mods;
			if (e[t + 1] === "?") {
				let r = Ot.exec(e.slice(t, t + 12));
				if (!r) throw new I("lookaround or named group");
				let i = Fe({}, n);
				for (let e of r[1]) i[e] = !0;
				for (let e of r[2] ?? "") i[e] = !1;
				this.mods = i, this.i = t + r[0].length;
			} else this.i = t + 1;
			let r = this.parseAlt();
			if (e[this.i] !== ")") throw new I("unclosed group");
			return this.i++, this.mods = n, r;
		}
		if (n === "[") {
			let n = t + 1;
			for (e[n] === "^" && n++; n < e.length && e[n] !== "]";) n += e[n] === "\\" ? 2 : 1;
			if (n >= e.length) throw new I("unclosed class");
			return this.i = n + 1, this.atom(e.slice(t, this.i));
		}
		if (n === ".") return this.i++, this.atom(this.iregexp ? "[^\\n\\r]" : ".");
		if (n === "\\") return !this.unicode && e[t + 1] === "c" && !/[a-zA-Z]/.test(e[t + 2] ?? "") ? (this.i = t + 1, this.atom("\\\\", "\\")) : (this.i = t + this.escapeLength(t), this.atom(e.slice(t, this.i)));
		if (n === "*" || n === "+" || n === "?" || n === ")") throw new I("nothing to repeat");
		let r = e.codePointAt(t), i = this.unicode && r > 65535 ? String.fromCodePoint(r) : n;
		return this.i = t + i.length, this.atom(Tt.has(i) ? `\\${i}` : i, i);
	}
	escapeLength(e) {
		let { src: t, unicode: n } = this, r = t[e + 1];
		if (r === void 0) throw new I("trailing backslash");
		if (r === "b" || r === "B") throw new I("word boundary");
		if (r >= "1" && r <= "9") throw new I("backreference");
		if (r === "0") {
			if (n) return 2;
			let r = 2;
			for (; r < 4 && /[0-7]/.test(t[e + r] ?? "");) r++;
			return r;
		}
		if (r === "c") return 3;
		if (r === "x" && /^[0-9a-fA-F]{2}/.test(t.slice(e + 2))) return 4;
		if (n && (r === "p" || r === "P" || r === "u") && t[e + 2] === "{") {
			let n = t.indexOf("}", e + 3);
			if (n === -1) throw new I("unclosed escape");
			return n - e + 1;
		}
		if (r === "u" && Dt.test(t.slice(e + 2))) {
			let r = parseInt(t.slice(e + 2, e + 6), 16);
			if (n && r >= 55296 && r <= 56319 && t.slice(e + 6, e + 8) === "\\u") {
				let n = t.slice(e + 8, e + 12);
				if (Dt.test(n) && parseInt(n, 16) >= 56320 && parseInt(n, 16) <= 57343) return 12;
			}
			return 6;
		}
		return 2;
	}
	parseQuantifier(e) {
		let { src: t } = this, n = t[this.i], r, i;
		if (n === "*") r = 0, i = Infinity, this.i++;
		else if (n === "+") r = 1, i = Infinity, this.i++;
		else if (n === "?") r = 0, i = 1, this.i++;
		else if (n === "{") {
			let n = Et.exec(t.slice(this.i));
			if (!n) return e;
			r = Number(n[1]), i = n[2] === void 0 ? r : n[2] === "" ? Infinity : Number(n[2]), this.i += n[0].length;
		} else return e;
		if (t[this.i] === "?" && this.i++, r > pt || i !== Infinity && i > pt) throw new I("repetition too large");
		return {
			t: "rep",
			node: e,
			min: r,
			max: i
		};
	}
}, jt = class {
	constructor(e) {
		this.unicode = e, this.op = [], this.x = [], this.y = [], this.atoms = [], this.atomIds = /* @__PURE__ */ new Map(), this.work = 0;
	}
	emit(e, t = 0, n = 0) {
		if (this.op.length >= pt) throw new I("pattern too large");
		return this.op.push(e), this.x.push(t), this.y.push(n), this.op.length - 1;
	}
	atomId(e) {
		let t = (e.mods.i ? "i" : "") + (e.mods.s ? "s" : "") + (this.unicode ? "u" : ""), n = `${t}/${e.src}`, r = this.atomIds.get(n);
		return r === void 0 && (r = this.atoms.length, this.atoms.push({
			re: RegExp(`^(?:${e.src})$`, t),
			literal: e.mods.i ? void 0 : e.literal
		}), this.atomIds.set(n, r)), r;
	}
	finish() {
		this.emit(St);
	}
	compile(e) {
		if (++this.work > 4 * pt) throw new I("pattern too large");
		switch (e.t) {
			case "atom":
				this.emit(_t, this.atomId(e));
				return;
			case "bol":
				this.emit(bt, +!!e.multiline);
				return;
			case "eol":
				this.emit(xt, +!!e.multiline);
				return;
			case "cat":
				for (let t of e.items) this.compile(t);
				return;
			case "alt": {
				let t = [];
				for (let n = 0; n < e.alts.length - 1; n++) {
					let r = this.emit(vt);
					this.x[r] = r + 1, this.compile(e.alts[n]), t.push(this.emit(yt)), this.y[r] = this.op.length;
				}
				this.compile(e.alts[e.alts.length - 1]);
				for (let e of t) this.x[e] = this.op.length;
				return;
			}
			case "rep":
				for (let t = 0; t < e.min; t++) this.compile(e.node);
				if (e.max === Infinity) {
					let t = this.emit(vt);
					this.x[t] = t + 1, this.compile(e.node), this.emit(yt, t), this.y[t] = this.op.length;
				} else {
					let t = [];
					for (let n = e.min; n < e.max; n++) {
						let n = this.emit(vt);
						this.x[n] = n + 1, t.push(n), this.compile(e.node);
					}
					for (let e of t) this.y[e] = this.op.length;
				}
				return;
		}
	}
}, Mt = (e, t, n) => {
	try {
		new RegExp(e, t);
		let r = t.includes("u"), i = new At(e, r, t, n).parse(), a = new jt(r);
		return a.compile(i), a.finish(), {
			op: a.op,
			x: a.x,
			y: a.y,
			atoms: a.atoms,
			unicode: r,
			sticky: t.includes("y")
		};
	} catch (e) {
		if (e instanceof RangeError) throw e;
		return null;
	}
}, Nt = (e, t, n, r) => {
	let { op: i, x: a, y: o, atoms: s, unicode: c, sticky: l } = e, u = n.regexWork ?? n, { clist: d, nlist: f } = r, p = 0, m = 0, { onList: ee, stack: h, atomGen: te, atomHit: ne } = r, g = r.gen, re = r.step;
	r.gen = g + t.length + 2, r.step = re + t.length + 2;
	let _ = 0, v = !1, y = (e, n, r) => {
		let s = 0;
		h[s++] = r;
		let c = 0;
		for (; s > 0;) {
			let r = h[--s];
			if (ee[r] !== g) switch (ee[r] = g, ++c === 64 && (u(c), c = 0), i[r]) {
				case _t:
					e[n++] = r;
					break;
				case St: return u(c), v = !0, n;
				case yt:
					h[s++] = a[r];
					break;
				case vt:
					h[s++] = o[r], h[s++] = a[r];
					break;
				case bt:
					(_ === 0 || a[r] === 1 && kt(t.charCodeAt(_ - 1))) && (h[s++] = r + 1);
					break;
				case xt: (_ === t.length || a[r] === 1 && kt(t.charCodeAt(_))) && (h[s++] = r + 1);
			}
		}
		return u(c), n;
	};
	if (g++, p = y(d, 0, 0), v) return !0;
	for (; _ < t.length;) {
		if (p === 0 && l) return !1;
		let e = (c ? t.codePointAt(_) : t.charCodeAt(_)) > 65535 ? 2 : 1, n = t.slice(_, _ + e), r = re + _ + 1;
		g++, m = 0, _ += e;
		for (let e = 0; e < p; e++) {
			let t = d[e], i = a[t];
			if (te[i] !== r) {
				te[i] = r;
				let e = s[i];
				ne[i] = (e.literal === void 0 ? e.re.test(n) : e.literal === n) ? 1 : 0;
			}
			if (ne[i] === 1 && (m = y(f, m, t + 1), v)) return !0;
		}
		if (!l && (m = y(f, m, 0), v)) return !0;
		let i = d;
		d = f, f = i, p = m;
	}
	return !1;
}, Pt = (e, t, n) => {
	let r = wt(e, t.length);
	try {
		return Nt(e, t, n, r);
	} finally {
		e.scratch = r;
	}
}, Ft = 256, L = /* @__PURE__ */ new Map(), It = 0, Lt = (e, t, n, r, i = !1) => {
	if (e.length > mt || t.length > 7 || !F.test(t)) return null;
	let a = `${t}/${+!!n}/${+!!i}`, o = L.get(e)?.get(a);
	if (o !== void 0) return r(e.length), o;
	let s = Array.from(e).join(""), c = gt(s) > ht ? null : Mt(n ? `^(?:${s})$` : s, t, i);
	It >= Ft && (L.clear(), It = 0);
	let l = L.get(s);
	return l === void 0 && L.set(s, l = /* @__PURE__ */ new Map()), l.set(a, c), It++, r(s.length + (c === null ? 0 : c.op.length)), c;
}, Rt = (e, t, n) => {
	var r;
	return (r = n.regexProgram) == null || r.call(n, e.op.length), Pt(e, t, n);
}, zt = class {
	constructor(e) {
		this.nodes = e;
	}
}, Bt = (e) => {
	let t = !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\\" && n + 1 < e.length) {
			let r = e[n + 1];
			if ((r === "b" || r === "B") && !t) return !0;
			n++;
		} else r === "[" && !t ? t = !0 : r === "]" && t && (t = !1);
	}
	return !1;
}, Vt = (e) => {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n === "\\") {
			let n = e[t + 1];
			if (n >= "1" && n <= "9") return !1;
			t++;
		} else if (n === "(" && e[t + 1] === "?") {
			let n = e[t + 2];
			if (n === "=" || n === "!") return !1;
			if (n === "<") {
				let n = e[t + 3];
				if (n === "=" || n === "!" || /[a-zA-Z]/.test(n ?? "")) return !1;
			}
		}
	}
	return !Bt(e);
}, Ht = 256, Ut = /* @__PURE__ */ new Map(), Wt = (e, t) => {
	let n = Ut.get(e);
	return n === void 0 && (n = Vt(e), Ut.size >= Ht && Ut.clear(), Ut.set(Array.from(e).join(""), n)), t(e.length), n;
}, Gt = /* @__PURE__ */ new Map(), Kt = (e, t) => {
	let n = Gt.get(e);
	return n === void 0 && (n = ft(e), n !== null && (n = Array.from(n).join("")), Gt.size >= Ht && Gt.clear(), Gt.set(Array.from(e).join(""), n)), t(e.length), n;
}, qt = 256, Jt = (e, t, n, r, i, a, o = !1) => {
	let s = a === void 0 ? void 0 : i.regexSites, c = s?.get(a);
	if (c === void 0) {
		if (e.length > mt) c = null;
		else if (o) {
			let n = Kt(e, i);
			c = n === null ? null : Lt(n, t, r, i, !0);
		} else c = Wt(e, i) ? Lt(e, t, r, i) : null;
		s !== void 0 && (s.size >= qt && s.clear(), s.set(a, c));
	}
	return c !== null && Rt(c, n, i);
}, Yt = {
	length: (e, t) => {
		let n = e[0];
		if (j(n)) {
			t(n.length);
			let e = n.length;
			for (let t = 0; t < n.length - 1; t++) {
				let r = n.charCodeAt(t);
				if (r >= 55296 && r <= 56319) {
					let r = n.charCodeAt(t + 1);
					r >= 56320 && r <= 57343 && (e--, t++);
				}
			}
			return e;
		}
		if (O(n)) return D(n);
		if (k(n)) {
			let e = E(n);
			return t(e.length), e.length;
		}
	},
	count: (e) => e[0].nodes.length,
	match: (e, t, n) => {
		let r = e[0], i = e[1];
		return !j(r) || !j(i) ? !1 : Jt(i, "u", r, !0, t, n, !0);
	},
	search: (e, t, n) => {
		let r = e[0], i = e[1];
		return !j(r) || !j(i) ? !1 : Jt(i, "u", r, !1, t, n, !0);
	},
	value: (e) => {
		let { nodes: t } = e[0];
		return t.length === 1 ? t[0] : void 0;
	}
}, Xt = (e, t, n = w) => e === void 0 && t === void 0 || Re(e, t, n), Zt = (e, t, n = w) => !Re(e, t, n), Qt = (e) => e >= 55296 && e <= 57343 ? e + 8192 : e >= 57344 ? e - 2048 : e, $t = (e, t) => {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e.charCodeAt(r), i = t.charCodeAt(r);
		if (n !== i) return Qt(n) - Qt(i);
	}
	return e.length - t.length;
}, en = (e, t, n = w) => A(e) && A(t) ? e < t : j(e) && j(t) ? (n(Math.min(e.length, t.length)), $t(e, t) < 0) : !1, tn = (e, t, n = w) => en(e, t, n) || Xt(e, t, n), nn = (e, t, n = w) => A(e) && A(t) ? e > t : j(e) && j(t) ? (n(Math.min(e.length, t.length)), $t(e, t) > 0) : !1, rn = (e, t, n = w) => nn(e, t, n) || Xt(e, t, n), an = (e, t) => typeof e == "string" && typeof t == "string" && e.length === t.length ? e.length : 0, on = (e, t, n) => {
	let r = D(e);
	for (let i = 0; i < r; i++) {
		let r = ze(e, i);
		if (n(1 + an(r, t)), r === t || r !== r && t !== t) return i;
	}
	return -1;
}, sn = (e) => typeof e == "number" ? "n" + String(e) : typeof e == "string" ? "s" + e : e, cn = (e) => typeof e == "string" && e.length + 1 > Be, ln = (e, t, n) => {
	let r = n?.get(e);
	if (r) return r;
	let i = {
		set: /* @__PURE__ */ new Set(),
		long: []
	}, a = D(e);
	for (let n = 0; n < a; n++) {
		let r = ze(e, n);
		t(1 + (typeof r == "string" ? r.length : 0)), cn(r) ? i.long.push(r) : i.set.add(sn(r));
	}
	return n?.set(e, i), i;
}, un = ({ set: e, long: t }, n, r) => {
	if (cn(n)) {
		for (let e of t) if (r(1 + an(e, n)), e === n) return !0;
		return !1;
	}
	return e.size === 0 ? (r(), !1) : (r(1 + (typeof n == "string" ? 2 * n.length : 0)), e.has(sn(n)));
}, dn = (e, t, n) => {
	let r = D(e);
	for (let i = 0; i < r; i++) if (n(), T(e, i) && t(e[i])) return !0;
	return !1;
}, fn = {
	eq: Xt,
	ne: Zt,
	lt: en,
	le: tn,
	gt: nn,
	ge: rn,
	in: (e, t, n = w) => O(t) ? on(t, e, n) !== -1 : !1,
	nin: (e, t, n = w) => O(t) ? on(t, e, n) === -1 : !1,
	subsetof: (e, t, n = w, r) => {
		if (!O(e) || !O(t)) return !1;
		let i = ln(t, n, r);
		return !dn(e, (e) => !un(i, e, n), n);
	},
	anyof: (e, t, n = w, r) => {
		if (!O(e) || !O(t)) return !1;
		let i = ln(t, n, r);
		return dn(e, (e) => un(i, e, n), n);
	},
	noneof: (e, t, n = w, r) => {
		if (!O(e) || !O(t)) return !1;
		let i = ln(t, n, r);
		return !dn(e, (e) => un(i, e, n), n);
	},
	sizeof: (e, t) => !O(e) && !j(e) || !O(t) && !j(t) ? !1 : (O(e) ? D(e) : e.length) === (O(t) ? D(t) : t.length),
	size: (e, t) => !O(e) && !j(e) || !A(t) ? !1 : (O(e) ? D(e) : e.length) === t
}, pn = (e) => !O(e) && !j(e) ? !1 : (O(e) ? D(e) : e.length) === 0, mn = (e, t, n, r = w, i) => !j(e) || !j(t) ? !1 : Jt(i !== void 0 && r.regexSites?.has(i) === !0 ? "" : t.slice(1, -1), n, e, !1, r, i), hn = (e) => e.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\x08/g, "\\b").replace(/\f/g, "\\f").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/[\x00-\x07\x0b\x0e-\x1f]/g, (e) => "\\u00" + e.charCodeAt(0).toString(16).padStart(2, "0")), R = (e, t) => e.concat(`[${t}]`), gn = (e, t) => e < 0 ? t + e : e, _n = (e, t) => {
	let n = D(e), r = gn(t, n);
	return r >= 0 && r < n ? {
		exists: !0,
		value: T(e, r) ? e[r] : void 0,
		index: r
	} : { exists: !1 };
}, vn = (e, t) => {
	for (let n of t) e.push(n);
}, yn = 1e6, bn = 100, xn = 1e6, Sn = 20, Cn = 1e4, wn = 1e4, Tn = class {
	constructor(e) {
		this.weight = 0, this.nodes = 0, this.stringPositions = 0, this.done = !1, this.seen = /* @__PURE__ */ new Set(), this.frames = [], this.visit(e);
	}
	advance(e) {
		let t = this.nodes + e, { frames: n } = this;
		for (; n.length > 0 && this.nodes < t;) {
			let e = n[n.length - 1];
			if (e.i >= e.length) {
				n.pop();
				continue;
			}
			let t = e.i++;
			if (e.keys === null) {
				let n = e.container;
				if (e.indices !== null) {
					let r = Number(e.indices[t]);
					T(n, r) && this.visit(n[r]);
				} else if (T(n, t)) this.visit(n[t]);
				else if (++e.holes > wn) {
					let r = e.length, i = Object.getOwnPropertyNames(n).filter((e) => {
						let n = Number(e);
						return Number.isInteger(n) && n > t && n < r && String(n) === e;
					});
					e.indices = i, e.length = i.length, e.i = 0;
				}
			} else {
				let n = e.container, r = e.keys[t];
				if (!T(n, r)) continue;
				this.weight += r.length, this.visit(n[r]);
			}
		}
		n.length === 0 && (this.done = !0);
	}
	visit(e) {
		if (this.nodes++, this.weight += typeof e == "string" ? 1 + e.length : 1, typeof e == "string" && (this.stringPositions += 1 + e.length), typeof e == "object" && e && !this.seen.has(e)) {
			if (this.seen.add(e), O(e)) this.frames.push({
				container: e,
				keys: null,
				indices: null,
				length: D(e),
				i: 0,
				holes: 0
			});
			else if (k(e)) {
				let t = Object.keys(e);
				this.frames.push({
					container: e,
					keys: t,
					indices: null,
					length: t.length,
					i: 0,
					holes: 0
				});
			}
		}
	}
}, En = class {
	constructor(e, t = {}) {
		this.steps = 0, this.largestRegexProgram = 0, this.regexSteps = 0, this.rootQueryCache = /* @__PURE__ */ new Map(), this.setCaches = /* @__PURE__ */ new Map(), this.siteSetCache = (e) => {
			let t = this.setCaches.get(e);
			return t === void 0 && (t = /* @__PURE__ */ new WeakMap(), this.setCaches.set(e, t)), t;
		}, this.canonicalNames = /* @__PURE__ */ new Map(), this.canonicalName = (e, t) => {
			let n = this.canonicalNames.get(e);
			return n === void 0 && (this.tick(t.length), n = Object.keys({ [t]: 0 })[0], this.canonicalNames.set(e, n), this.escapedNames.has(n) || this.escapedNames.set(n, hn(n))), n;
		}, this.escapedNames = /* @__PURE__ */ new Map(), this.formatStringLiteralPath = (e, t) => {
			let n = this.escapedNames.get(t);
			return n === void 0 && (this.tick(t.length), n = hn(t), this.escapedNames.set(t, n)), e.concat(`['${n}']`);
		}, this.forEachElement = (e, t) => {
			let n = D(e);
			for (let r = 0; r < n; r++) this.tick(), T(e, r) && t(e[r], r);
		}, this.retained = 0, this.retain = () => {
			if (!(++this.retained <= this.retainedLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new Tn(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(Cn, Math.ceil((this.retained - this.retainedLimit) / Sn))), this.raiseLimits(e), this.retained <= this.retainedLimit) return;
					if (this.raiseLimits(e), this.retained <= this.retainedLimit) return;
				}
				throw new C(`Query retains more than ${this.retainedLimit} nodes`);
			}
		}, this.raiseLimits = (e) => {
			let t = Math.min(this.regexSteps, this.largestRegexProgram * e.stringPositions);
			this.stepLimit = Math.max(yn, bn * e.weight) + t, this.retainedLimit = Math.max(xn, Sn * e.nodes);
		}, this.tick = Object.assign((e = 1) => {
			if (this.steps += e, !(this.steps <= this.stepLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new Tn(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(Cn, Math.ceil((this.steps - this.stepLimit) / bn))), this.raiseLimits(e), this.steps <= this.stepLimit) return;
					if (this.raiseLimits(e), this.steps <= this.stepLimit) return;
				}
				throw new C(`Query exceeded ${this.stepLimit} evaluation steps`);
			}
		}, {
			regexProgram: (e) => {
				this.largestRegexProgram = Math.max(this.largestRegexProgram, e);
			},
			regexWork: (e) => {
				this.regexSteps += e, this.tick(e);
			},
			regexSites: /* @__PURE__ */ new Map()
		}), this.readsCurrent = /* @__PURE__ */ new WeakMap(), this.invariantResults = /* @__PURE__ */ new Map(), this.isInvariant = (e) => (this.readsCurrent.has(e) || this.classify(e), !this.readsCurrent.get(e)), this.classify = (e) => {
			let t = this.readsCurrent, n = [], r = (e) => {
				if (typeof e != "object" || !e) return !1;
				let r = t.get(e);
				if (r !== void 0) return r;
				let i = e.type;
				if (i === "current") return t.set(e, !0), !0;
				if (i === "filterExpression" || i === "value") return t.set(e, !1), !1;
				let a = Object.values(e);
				n.push({
					node: e,
					children: a,
					i: 0,
					reads: !1
				});
			};
			for (r(e); n.length > 0;) {
				let e = n[n.length - 1];
				e.i < e.children.length ? r(e.children[e.i++]) === !0 && (e.reads = !0) : (t.set(e.node, e.reads), n.pop(), e.reads && n.length > 0 && (n[n.length - 1].reads = !0));
			}
		}, this.memoInvariant = (e, t) => {
			if (!this.isInvariant(e)) return t();
			if (this.invariantResults.has(e)) return this.invariantResults.get(e);
			let n = t();
			return this.invariantResults.set(e, n), n;
		}, this.handleRootQuery = (e, t) => {
			if (this.rootQueryCache.has(e)) return this.rootQueryCache.get(e);
			let n = this.handleSubscript(this.rootPayload, t);
			return this.rootQueryCache.set(e, n), n;
		}, this.handleIdentifier = (e, t) => this.selectMember(e, t), this.handleStringLiteral = (e, t) => this.selectMember(e, t), this.selectMember = ({ value: e, paths: t }, n) => {
			if (!k(e)) return;
			let r = this.canonicalName(n, n.value);
			if (T(e, r)) return {
				value: e[r],
				paths: this.formatStringLiteralPath(t, r)
			};
		}, this.handleWildcard = ({ value: e, paths: t }) => {
			if (O(e)) {
				let n = [];
				return this.forEachElement(e, (e, r) => {
					this.retain(), n.push({
						value: e,
						paths: R(t, r)
					});
				}), n;
			}
			if (k(e)) {
				let n = E(e);
				this.tick(n.length);
				let r = [];
				for (let i of n) T(e, i) && (this.retain(), r.push({
					value: e[i],
					paths: this.formatStringLiteralPath(t, i)
				}));
				return r;
			}
			return [];
		}, this.handleNumericLiteral = ({ value: e, paths: t }, n) => {
			if (!O(e)) return;
			let r = _n(e, n.value);
			if (r.exists) return {
				value: r.value,
				paths: R(t, r.index)
			};
		}, this.handleDotNumericLiteral = ({ value: e, paths: t }, n) => {
			if (O(e)) {
				let r = _n(e, n.value);
				return r.exists ? {
					value: r.value,
					paths: R(t, r.index)
				} : void 0;
			}
			if (k(e)) {
				let r = String(n.value);
				return T(e, r) ? {
					value: e[r],
					paths: this.formatStringLiteralPath(t, r)
				} : void 0;
			}
		}, this.handleSlices = ({ value: e, paths: t }, n) => {
			if (!O(e)) return [];
			let r = D(e), i = n.step ?? 1;
			if (i === 0) return [];
			let a, o;
			i > 0 ? (a = n.start === null ? 0 : gn(n.start, r), o = n.end === null ? r : gn(n.end, r)) : (a = n.start === null ? r - 1 : gn(n.start, r), o = n.end === null ? -r - 1 : gn(n.end, r));
			let s, c;
			i > 0 ? (s = Math.max(a, 0), c = Math.min(o, r)) : (c = Math.min(a, r - 1), s = Math.max(o, -1));
			let l = [], u = i > 0 ? s : c;
			for (; i > 0 && u < c || i < 0 && u > s;) this.tick(), this.retain(), l.push({
				value: T(e, u) ? e[u] : void 0,
				paths: R(t, u)
			}), u += i;
			return l;
		}, this.handleUnions = (e, t) => {
			let n = [];
			for (let r of t.values) switch (this.tick(), r.type) {
				case "identifier":
					if (k(e.value)) {
						let t = this.handleIdentifier(e, r);
						M(t) && (this.retain(), n.push(t));
					}
					break;
				case "stringLiteral":
					if (k(e.value)) {
						let t = this.handleStringLiteral(e, r);
						M(t) && (this.retain(), n.push(t));
					}
					break;
				case "numericLiteral":
					if (O(e.value)) {
						let t = this.handleNumericLiteral(e, r);
						M(t) && (this.retain(), n.push(t));
					}
					break;
				case "wildcard":
					vn(n, this.handleWildcard(e));
					break;
				case "slices":
				case "filterExpression": vn(n, this.handleBracketExpressionContent(e, r));
			}
			return n;
		}, this.handleDotdot = (e, t) => {
			let n = [];
			return this.collectDotdot(e, t, n), n;
		}, this.collectDotdot = (e, t, n) => {
			let r = t.value, i = [];
			this.tick();
			let a = e;
			for (; a !== void 0;) {
				let e = a.value;
				switch (r.type) {
					case "bracketMember": {
						let e = this.handleBracketMemberContent(a, r.value);
						M(e) && (this.retain(), n.push(e));
						break;
					}
					case "bracketExpression":
						vn(n, this.handleBracketExpressionContent(a, r.value));
						break;
					case "wildcard":
						vn(n, this.handleWildcard(a));
						break;
					case "identifier": {
						let e = this.handleIdentifier(a, r);
						M(e) && (this.retain(), n.push(e));
						break;
					}
				}
				if (k(e)) {
					let t = E(e);
					this.tick(t.length), i.push({
						parent: a,
						keys: t,
						length: t.length,
						i: 0
					});
				} else O(e) && i.push({
					parent: a,
					keys: null,
					length: D(e),
					i: 0
				});
				for (a = void 0; i.length > 0;) {
					let e = i[i.length - 1];
					if (e.i >= e.length) {
						i.pop();
						continue;
					}
					let t = e.i++;
					if (e.keys === null) {
						this.tick();
						let n = e.parent.value;
						if (!T(n, t)) continue;
						a = {
							value: n[t],
							paths: R(e.parent.paths, t)
						};
					} else {
						let n = e.parent.value, r = e.keys[t];
						if (!T(n, r)) continue;
						a = {
							value: n[r],
							paths: this.formatStringLiteralPath(e.parent.paths, r)
						};
					}
					break;
				}
			}
		}, this.handleOperationContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "root": return this.handleRootQuery(t, t.next);
				case "current": return this.handleSubscript(e, t.next);
				case "value": return {
					value: t.value,
					paths: e.paths
				};
				case "groupOperation": return this.memoInvariant(t, () => this.handleOperationContent(e, t.value));
				case "functionCall": return {
					value: this.handleFunctionCall(e, t),
					paths: e.paths
				};
				case "operation": {
					let n = [], r = t;
					for (; r.type === "operation";) n.push({
						operator: r.operator,
						right: r.right
					}), r = r.left;
					let i = this.handleOperationContent(e, r)?.value;
					this.tick(n.length);
					for (let t = n.length - 1; t >= 0; t--) {
						let r = this.handleOperationContent(e, n[t].right)?.value;
						if (!A(i) || !A(r)) i = void 0;
						else switch (n[t].operator) {
							case "plus":
								i += r;
								break;
							case "minus":
								i -= r;
								break;
							case "div":
								i = r === 0 ? void 0 : i / r;
								break;
							case "multi": i *= r;
						}
					}
					return A(i) ? {
						value: i,
						paths: e.paths
					} : void 0;
				}
			}
		}, this.handleComparator = (e, t) => this.memoInvariant(t, () => this.evaluateComparator(e, t)), this.evaluateComparator = (e, t) => {
			let n = this.handleOperationContent(e, t.left)?.value;
			if (t.operator === "empty") return pn(n);
			if (t.operator === "reg") return mn(n, t.right.value, t.right.opts, this.tick, t);
			let r = this.handleOperationContent(e, t.right)?.value, i = fn[t.operator];
			if (i) {
				let e = this.isInvariant(t.right) ? this.siteSetCache(t.right) : void 0;
				return i(n, r, this.tick, e);
			}
			return !1;
		}, this.handleLogicalExpression = (e, t) => this.memoInvariant(t, () => this.evaluateLogicalExpression(e, t)), this.evaluateLogicalExpression = (e, t) => {
			let n = [], r = !this.isInvariant(t), i = t;
			for (; i.type === "logicalExpression" && (i === t || !r || !this.isInvariant(i));) n.push({
				operator: i.operator,
				right: i.right
			}), i = i.left;
			this.tick(n.length);
			let a = this.handleFilterExpressionContent(e, i);
			for (let t = n.length - 1; t >= 0; t--) (n[t].operator === "and" ? a : !a) && (a = this.handleFilterExpressionContent(e, n[t].right));
			return a;
		}, this.handleFunctionCall = (e, t) => this.memoInvariant(t, () => this.evaluateFunctionCall(e, t)), this.evaluateFunctionCall = (e, t) => {
			let n = t.name === "count" || t.name === "value", r = t.args.map((t) => {
				let r = this.handleOperationContent(e, t);
				return !n || t.type !== "root" && t.type !== "current" ? r?.value : r?.isIndefinite ? new zt(r.value) : new zt(M(r?.value) ? [r?.value] : []);
			}), i = Yt[t.name], a = t.args[1], o = a?.type === "stringLiteral" || a?.subtype === "string";
			return i ? i(r, this.tick, o ? t : void 0) : void 0;
		}, this.handleFilterExpressionContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "logicalExpression": return this.handleLogicalExpression(e, t);
				case "comparator": return this.handleComparator(e, t);
				case "groupExpression": return this.memoInvariant(t, () => this.handleFilterExpressionContent(e, t.value));
				case "notExpression": return this.memoInvariant(t, () => !this.handleFilterExpressionContent(e, t.value));
				case "functionCall": return !!this.handleFunctionCall(e, t);
				case "root": {
					let e = this.handleRootQuery(t, t.next);
					return e?.isIndefinite ? Array.isArray(e.value) && e.value.length > 0 : M(e);
				}
				case "current": {
					let n = this.handleSubscript(e, t.next);
					return n?.isIndefinite ? Array.isArray(n.value) && n.value.length > 0 : M(n);
				}
				case "value": return !!t.value;
			}
		}, this.handleBracketMemberContent = (e, t) => {
			switch (t.type) {
				case "identifier": return this.handleIdentifier(e, t);
				case "numericLiteral": return this.handleNumericLiteral(e, t);
				case "stringLiteral": return this.handleStringLiteral(e, t);
			}
		}, this.handleBracketExpressionContent = (e, t) => {
			let n = e.value;
			switch (t.type) {
				case "filterExpression": {
					let r = [];
					if (O(n)) this.forEachElement(n, (n, i) => {
						let a = {
							value: n,
							paths: R(e.paths, i)
						};
						this.handleFilterExpressionContent(a, t.value) && (this.retain(), r.push(a));
					});
					else if (k(n)) {
						let i = E(n);
						this.tick(i.length);
						for (let a of i) {
							if (!T(n, a)) continue;
							let i = {
								value: n[a],
								paths: this.formatStringLiteralPath(e.paths, a)
							};
							this.handleFilterExpressionContent(i, t.value) && (this.retain(), r.push(i));
						}
					}
					return r;
				}
				case "unions": return this.handleUnions(e, t);
				case "wildcard": return this.handleWildcard(e);
				case "slices": return this.handleSlices(e, t);
			}
		}, this.isIndefiniteSegment = (e) => {
			let t = e.value;
			return t.type === "bracketExpression" || t.type === "dotdot" || t.type === "dot" && t.value.type === "wildcard";
		}, this.selectMany = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketExpression": return this.handleBracketExpressionContent(e, n.value);
				case "dotdot": return this.handleDotdot(e, n);
				default: return this.handleWildcard(e);
			}
		}, this.selectOne = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketMember": return this.handleBracketMemberContent(e, n.value);
				case "dot":
					if (n.value.type === "identifier") return this.handleIdentifier(e, n.value);
					if (n.value.type === "numericLiteral") return this.handleDotNumericLiteral(e, n.value);
			}
		}, this.handleSubscript = (e, t) => {
			if (t === null) return e;
			let n = [], r = [{
				node: e,
				segment: t
			}], i = !1;
			for (; r.length > 0;) {
				let { node: e, segment: t } = r.pop(), a;
				if (this.isIndefiniteSegment(t)) i = !0, a = this.selectMany(e, t);
				else {
					this.tick();
					let n = this.selectOne(e, t);
					if (!M(n)) continue;
					a = [n];
				}
				let o = t.next;
				if (o === null) vn(n, a);
				else for (let e = a.length - 1; e >= 0; e--) r.push({
					node: a[e],
					segment: o
				});
			}
			if (!i) return n[0];
			let a = [], o = [];
			for (let e of n) a.push(e.value), o.push(e.paths);
			return {
				value: a,
				paths: o,
				isIndefinite: !0
			};
		}, this.handleRoot = (e) => {
			try {
				return this.handleSubscript(this.rootPayload, e.next);
			} catch (e) {
				throw He(e) ? new C("Query is nested too deeply") : Ue(e) ? new C("Query result is too large") : e;
			}
		}, this.rootPayload = {
			value: e,
			paths: "$"
		}, this.adaptiveLimit = t.maxSteps === void 0, this.stepLimit = t.maxSteps ?? yn, this.retainedLimit = this.adaptiveLimit ? xn : Infinity;
	}
}, Dn = (e, t, n) => {
	let r = tt(t), i = new En(e, n).handleRoot(r);
	return !i?.isIndefinite && n.returnArray ? We(i) ? [] : [i.value] : i?.value;
}, On = (e, t, n) => {
	let r = [];
	for (let i of t) {
		let t = Dn(e, i, n);
		M(t) && r.push(t);
	}
	return r;
}, z = (e, t, n = {}) => {
	try {
		return O(t) ? On(e, t, n) : Dn(e, t, n);
	} catch (e) {
		if (!n.hideExceptions) throw e;
		return n.returnArray ? [] : void 0;
	}
}, kn = {
	unshift: (e, t) => e?.unshift(structuredClone(t)),
	push: (e, t) => e?.push(structuredClone(t)),
	unshiftSerialToRows: (e, t) => {
		e?.forEach((e, n) => {
			let r = structuredClone(t);
			r.textContent = n + 1, e?.children?.unshift(r);
		});
	},
	pushToRows: (e, t) => {
		e?.forEach((e) => {
			e?.children?.push(structuredClone(t));
		});
	}
}, An = {
	applyTemplate: (e, t) => {
		let n = x[e.templateKey], r = S(z(t, e.sourcePath), n);
		z(t, e.destinationPath?.jsonPath, { returnArray: !0 })[0]?.push(r);
	},
	fromCollection: (e, t) => {
		let n = x[e.templateKey], r = Te(z(t, e.sourcePath), n);
		z(t, e.destinationPath?.jsonPath, { returnArray: !0 })[0]?.push(...r);
	},
	rowOnColumn: (e, t) => {
		let n = De({
			columns: z(t, e.sourcePath?.columns),
			data: z(t, e.sourcePath?.rows),
			columnSpec: x[e.templateKey?.columnKey],
			rowSpec: x[e.templateKey?.rowKey]
		});
		z(t, e.destinationPath?.jsonPath, { returnArray: !0 })[0]?.push(...n);
	},
	columnOnRow: (e, t) => {
		let n = Oe({
			columns: z(t, e.sourcePath?.columns),
			data: z(t, e.sourcePath?.rows),
			columnSpec: x[e.templateKey?.columnKey],
			rowSpec: x[e.templateKey?.rowKey]
		});
		z(t, e.destinationPath?.jsonPath, { returnArray: !0 })[0]?.push(...n);
	}
}, jn = (e, t, n = !1) => {
	if (e.skipIf && z(t.base, e.skipIf, { returnArray: !0 }).length > 0) return t;
	if (e.func === null) {
		let r = x[e.templateKey];
		if (r === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
		let i = z(t, e.destinationPath?.jsonPath, { returnArray: !0 }), a = kn[e.destinationPath?.action];
		return a?.(i[0], r), n && console.log("template : ", i, r), n && console.log("state : ", t), t;
	}
	let r = An[e.func];
	if (!r) throw Error(`Unsupported instruction func: ${e.func}`);
	return r(e, t), n && console.log("state : ", t), t;
}, Mn = (e, t, n = !1) => {
	let r = pe[e];
	if (!r) throw Error(`Single instruction not found: ${e}`);
	return jn(r, t, n);
}, Nn = {
	"options-serial": [
		{
			narration: "Prepend the serial column width to the table colgroup.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForSerial",
			func: null
		},
		{
			narration: "Prepend the serial header cell to the table header row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		},
		{
			narration: "Prepend the serial number cell into each table body row.",
			destinationPath: {
				action: "unshiftSerialToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "buildBodyCell",
			func: null
		},
		{
			narration: "Prepend the serial footer cell to the table footer row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		}
	],
	"options-options-showButton": [
		{
			narration: "Append the options column width to the table colgroup.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForOption",
			func: null
		},
		{
			narration: "Append the options header cell to the table header row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForOption",
			func: null
		},
		{
			narration: "Append the options button cell into each table body row.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsButtonCell",
			func: null
		},
		{
			narration: "Append the options footer cell to the table footer row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "tdWithButtonSaveWarning",
			func: null
		}
	],
	"options-options-showEditButton": [
		{
			narration: "Append edit column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForEditOption",
			func: null
		},
		{
			narration: "Append edit header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForEditOption",
			func: null
		},
		{
			narration: "Append edit button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsEditButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the edit action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"options-options-showDeleteButton": [
		{
			narration: "Append delete column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForDeleteOption",
			func: null
		},
		{
			narration: "Append delete header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForDeleteOption",
			func: null
		},
		{
			narration: "Append delete button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsDeleteButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the delete action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"card-with-footer": [
		{
			narration: "Build card header content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardHeaderTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card body content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardBodyTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card footer content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardFooterTemplate",
			func: "applyTemplate"
		}
	],
	"table-search-toolbar": [
		{
			narration: "Insert the search toolbar frame before the table.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base.children"
			},
			sourcePath: null,
			templateKey: "searchToolbar",
			func: null,
			skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
		},
		{
			narration: "Insert the search label into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchLabel",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'table-title']"
		},
		{
			narration: "Insert the search helper text into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchHelper",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'search-feedback']"
		},
		{
			narration: "Insert the search input into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchInput",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'tableSearch']"
		}
	]
}, Pn = {
	single: Mn,
	multi: (e, t, n = !1) => {
		let r = Nn[e];
		if (!Array.isArray(r)) throw Error(`Multi instruction not found: ${e}`);
		return r.forEach((e) => jn(e, t, n)), t;
	}
}, Fn = (e, t, n = !1) => {
	if (!e || typeof e != "object") throw Error(`Invalid instruction descriptor: expected { type, key }, got ${String(e)}`);
	let { type: r, key: i } = e, a = Pn[r];
	if (!a) throw Error(`Unsupported instruction type "${r}" for key "${i}". Expected "single" or "multi".`);
	return a(i, t, n);
}, In = {
	name: "json-renderers-run-instructions",
	version: "1.14.1"
}, Ln = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps = {
		meta: In,
		runInstructions: e
	});
}, Rn = ({ instructions: e = [], base: t, data: n, showLog: r = !1 } = {}) => (e.forEach((e) => {
	Fn(e, {
		base: t,
		data: n
	}, r);
}), t);
Ln(Rn);
// node_modules/json-renderers-run-instructions/src/v22/runOptions/index.js
var zn = (e) => typeof e == "object" && !!e && !Array.isArray(e), Bn = Array.from(/* @__PURE__ */ new Set([...Object.keys(pe), ...Object.keys(Nn)])), Vn = (e) => pe[e] === void 0 ? Nn[e] === void 0 ? null : {
	type: "multi",
	key: e
} : {
	type: "single",
	key: e
}, Hn = ({ node: e, prefix: t, sequence: n, seen: r }) => {
	let i = (e) => {
		if (!e) return;
		let t = `${e.type}:${e.key}`;
		r.has(t) || (r.add(t), n.push(e));
	};
	for (let [a, o] of Object.entries(e)) {
		if (o === !1 || o == null) continue;
		let e = `${t}-${a}`;
		if (i(Vn(e)), zn(o)) Hn({
			node: o,
			prefix: e,
			sequence: n,
			seen: r
		});
		else if (o === !0) {
			let t = `${e}-`;
			for (let e of Bn) e.startsWith(t) && i(Vn(e));
		}
	}
}, Un = ({ options: e = {} } = {}) => {
	if (!zn(e)) return [];
	let t = [];
	return Hn({
		node: e,
		prefix: "options",
		sequence: t,
		seen: /* @__PURE__ */ new Set()
	}), t;
}, Wn = {
	name: "json-renderers-run-instructions",
	version: "1.22.1"
}, Gn = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.render = {
		meta: Wn,
		renderFunc: e
	});
}, Kn = ({ instructionMainKey: e, instructionSubKey: t, data: n, options: r, showLog: i = !1 } = {}) => {
	let a = ue[e]?.[t];
	if (!a) throw Error(`Definition not found: ${e}.${t}`);
	let o = x[a.baseFromSpec];
	if (o === void 0) throw Error(`Base spec not found: ${a.baseFromSpec}`);
	let s = structuredClone(o), c = a["instructions-type"] ?? [], l = r ? Un({ options: r }) : [], u = [...c, ...l];
	return i && console.log("[v22] instructions : ", u), Rn({
		instructions: u,
		base: s,
		data: n,
		showLog: i
	});
};
Gn(Kn);
// node_modules/json-renderers-build-form/src/v10/index.js
var qn = ({ type: e, data: t, columns: n, options: r, targetHtmlId: i, classToApply: a = "", appendPosition: o = "replace", showLog: s }) => ie({
	jsonSpec: Kn({
		instructionMainKey: "form",
		instructionSubKey: e,
		data: {
			columns: n,
			data: t
		},
		options: r
	}),
	targetHtmlId: i,
	appendPosition: o,
	classToApply: a,
	showLog: s
});
oe(qn);
// node_modules/dom-primitive-bindings/src/v9/register/meta.js
var Jn = {
	name: "dom-primitive-bindings",
	version: "1.9.0"
}, Yn = (e) => {
	e && typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.domPrimitive ??= {}, globalThis.ks.domPrimitive.bindings = {
		meta: Jn,
		bindEvents: e
	});
}, Xn = (e) => typeof e == "string" ? document.getElementById(e) || document.querySelector(e) : e && typeof e == "object" && "addEventListener" in e ? e : null, Zn = (e) => e && Xn(e) || null, Qn = ["event", "action"], $n = (e) => {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, er = (e) => !$n(e) || Object.keys(e).length !== Qn.length || !Qn.every((t) => Object.hasOwn(e, t)) ? !1 : Qn.every((t) => typeof e[t] == "string" && e[t].trim().length > 0), tr = (e) => {
	if (!Array.isArray(e)) throw TypeError("bindings must be an array.");
	if (e.length === 0) throw TypeError("bindings must contain at least one binding.");
	return e.forEach((e, t) => {
		if (!er(e)) throw TypeError(`bindings[${t}] must be an object with exactly two non-empty string properties: event and action.`);
	}), e;
}, nr = (e) => tr(e), rr = (e) => {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, ir = (e = {}, t = []) => {
	if (!rr(e)) throw TypeError("actions must be a plain, flat object.");
	for (let [t, n] of Object.entries(e)) if (typeof n != "function") throw TypeError(`actions.${t} must be a function.`);
	for (let n of t) if (typeof e[n.action] != "function") throw TypeError(`actions.${n.action} must be a function.`);
	return e;
}, ar = (e, t, n = {}) => {
	let r = Zn(e);
	if (!r) return null;
	let i = nr(t);
	return {
		container: r,
		bindings: i,
		actions: ir(n, i)
	};
}, or = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.event) ?? [];
		e.push(n), t.set(n.event, e);
	}
	return t;
}, sr = (e, t = {}) => or(e.map((e) => ({
	...e,
	action: t[e.action]
}))), cr = ({ bindings: e, event: t }) => {
	for (let n of e) n.action(t);
}, lr = (e, t, n) => {
	e.addEventListener(t, (e) => {
		cr({
			bindings: n,
			event: e
		});
	});
}, ur = (e, t) => {
	for (let [n, r] of t.entries()) lr(e, n, r);
	return e;
}, dr = (e, t = [], n = {}) => ar(e, t, n), fr = (e, t = [], n = {}) => {
	let r = dr(e, t, n);
	if (!r) return null;
	let { container: i, bindings: a } = r;
	return ur(i, sr(a, r.actions)), i;
};
Yn(fr);
// src/v13/container/click/bindings.json
var pr = [{
	event: "click",
	action: "onClick"
}], mr = {
	name: "dom-primitive-controller",
	version: "1.0.0"
}, hr = (e) => {
	e && typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.domPrimitive ??= {}, globalThis.ks.domPrimitive.controller = {
		meta: mr,
		identifyControl: e
	});
}, gr = (e, t) => {
	if (!e || typeof e != "object") throw TypeError("event must be a browser event.");
	if (!e.target || typeof e.target != "object") throw TypeError("event.target must be a DOM element.");
	if (!Array.isArray(t) || t.length === 0) throw TypeError("instructions must be a non-empty array.");
	return {
		event: e,
		instructions: t
	};
}, _r = {
	version: "1.19.1",
	name: "dom-primitive-engine"
}, vr = (e) => {
	e && typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.domPrimitive ??= {}, globalThis.ks.domPrimitive.engine = {
		meta: _r,
		runInstructions: e
	});
}, yr = ({ element: e, previousResult: t, instruction: n, clientData: r }) => {
	let i = n.sourcePath.fileName;
	if (i === "root") return e;
	if (i === "previous") return t;
	if (i === "clientData") return r;
}, br = (e, t) => {
	let n = e.arguments ?? {}, r = n.columns ?? t.columns, i = n.options ?? t.options, a = n.data ?? t.data;
	return {
		...n,
		columns: r,
		options: i,
		data: a
	};
}, xr = ({ element: e, previousResult: t, instruction: n, clientData: r, operations: i }) => {
	let a = yr({
		element: e,
		previousResult: t,
		instruction: n,
		clientData: r
	}), o = br(n, r), s = i[n.func] ?? r[n.func] ?? r?.functions?.[n.func];
	if (typeof s != "function") throw TypeError(`Unknown primitive operation: "${n.func}"`);
	return s(a, o, r);
}, Sr = (e, t, n) => {
	let r = e, i = t.selector;
	return r.closest(i);
}, Cr = (e, t, n) => {
	let r = e, i = t.selector;
	return !r || typeof r.querySelector != "function" ? null : r.querySelector(i);
}, wr = (e, t, n) => {
	let r = e, i = t.selector;
	return Array.from(r.querySelectorAll(i));
}, Tr = /* @__PURE__ */ t({
	closest: () => Sr,
	querySelector: () => Cr,
	querySelectorAll: () => wr
}), Er = (e, t, n) => {
	let r = e, i = t.trim ?? !0, a = r.textContent ?? "";
	return i ? a.trim() : a;
}, B = (e, t, n) => {
	let r = e, i = r.tagName?.toLowerCase(), a = r.type?.toLowerCase();
	return a === "checkbox" ? r.checked ? r.value || !0 : !1 : a === "radio" ? r.checked ? r.value : void 0 : i === "select" && r.multiple ? Array.from(r.selectedOptions, (e) => e.value) : "value" in r && i !== "button" ? r.value : r.textContent?.trim() ?? "";
}, V = (e, t, n) => {
	let r = e, i = t.columns ?? n.columns ?? [], a = t.read ?? "text", o = {};
	return r.forEach((e, t) => {
		let r = i[t];
		if (!r) return;
		let s = a === "value" ? B(e, {}, n) : Er(e, {}, n);
		o[r] = s;
	}), o;
}, H = (e, t, n) => {
	let r = e, i = {};
	return r.forEach((e) => {
		let t = e.name;
		if (!t) return;
		let r = B(e, {}, n);
		(e.type?.toLowerCase() !== "radio" || r !== void 0) && (Object.hasOwn(i, t) ? (Array.isArray(i[t]) || (i[t] = [i[t]]), i[t].push(r)) : i[t] = r);
	}), i;
}, U = /* @__PURE__ */ t({
	mapNamedValues: () => H,
	mapValues: () => V,
	readText: () => Er,
	readValue: () => B
}), Dr = (e, t, n) => {
	let r = t?.key ?? "Enter", i = e && typeof e == "object" && "key" in e ? e : t?.event ?? n?.event;
	return !i || i.key !== r ? null : i.target ?? i.currentTarget ?? e;
}, W = /* @__PURE__ */ t({ isKey: () => Dr }), Or = {
	...Tr,
	...U,
	...W
}, G = (e, t, n = {}) => {
	let r = e;
	for (let i of t) {
		if (r === null) return null;
		r = xr({
			element: e,
			previousResult: r,
			instruction: i,
			clientData: n,
			operations: Or
		});
	}
	return r;
};
// node_modules/dom-primitive-engine/src/v19/index.js
vr(G);
// node_modules/dom-primitive-controller/src/v1/identifyControl/index.js
var kr = (e, t, n = {}) => {
	let r = {
		event: e,
		instructions: t
	}, i = r.event.target, a = G(i, r.instructions, n);
	if (!a) return null;
	let o = e.currentTarget;
	return o && typeof o.contains == "function" && !o.contains(a) ? null : a;
}, K = (e, t, n = {}) => {
	let r = gr(e, t);
	return kr(r.event, r.instructions, n);
};
hr(K);
// src/v13/container/click/cancel/controlInstructions.json
var Ar = [{
	narration: "Identify the clicked Reset button.",
	sourcePath: { fileName: "root" },
	func: "closest",
	arguments: { selector: "#form-simple-reset-button-id" }
}], q = {
	findForm: [{
		narration: "Find the form element containing the Cancel button.",
		sourcePath: { fileName: "root" },
		func: "closest",
		arguments: { selector: "form" }
	}],
	findControls: [{
		narration: "Find the form element containing the Cancel button.",
		sourcePath: { fileName: "root" },
		func: "closest",
		arguments: { selector: "form" }
	}, {
		narration: "Find all editable controls inside the form.",
		sourcePath: { fileName: "previous" },
		func: "querySelectorAll",
		arguments: { selector: "input, select, textarea" }
	}]
}, J = ({ event: e, container: t, form: n }) => {
	let r = K(e, Ar);
	return !r || !t.contains(r) ? !1 : (e.preventDefault(), G(r, q.findForm) && (G(r, q.findControls)?.forEach((e) => {
		e.type === "checkbox" || e.type === "radio" ? e.checked = !1 : e.tagName?.toLowerCase() === "select" ? e.selectedIndex = -1 : e.value = "";
	}), n.actions.onCancel?.()), !0);
}, jr = [{
	narration: "Identify the clicked Submit button.",
	sourcePath: { fileName: "root" },
	func: "closest",
	arguments: { selector: "#form-simple-submit-button-id" }
}], Mr = {
	findForm: [{
		narration: "Find the form element containing the Submit button.",
		sourcePath: { fileName: "root" },
		func: "closest",
		arguments: { selector: "form" }
	}],
	findControls: [
		{
			narration: "Find the form element containing the Submit button.",
			sourcePath: { fileName: "root" },
			func: "closest",
			arguments: { selector: "form" }
		},
		{
			narration: "Find all named form controls in document order.",
			sourcePath: { fileName: "previous" },
			func: "querySelectorAll",
			arguments: { selector: "input[name], select[name], textarea[name]" }
		},
		{
			narration: "Read each control value and map it to its name.",
			sourcePath: { fileName: "previous" },
			func: "mapNamedValues"
		}
	]
}, Nr = ({ event: e, container: t, form: n }) => {
	let r = K(e, jr);
	if (!r || !t.contains(r)) return !1;
	e.preventDefault();
	let i = G(r, Mr.findControls);
	return n.actions.onSubmit?.(i ?? {}), !0;
}, Pr = ({ container: e, getForm: t }) => {
	fr(e, pr, { onClick: (n) => {
		console.log("FORM CLICK RECEIVED:", n.target);
		let r = t();
		if (!r) {
			console.log("FORM INSTANCE NOT FOUND");
			return;
		}
		let i = J({
			event: n,
			container: e,
			form: r
		});
		if (console.log("CANCEL RESULT:", i), i) return;
		let a = Nr({
			event: n,
			container: e,
			form: r
		});
		console.log("SUBMIT RESULT:", a);
	} });
}, Fr = /* @__PURE__ */ new WeakMap(), Y = ({ targetContainerId: e, form: t } = {}) => {
	if (typeof document > "u" || !e || !t) return;
	let n = document.getElementById(e);
	if (!n) return;
	let r = Fr.has(n);
	Fr.set(n, t), r || Pr({
		container: n,
		getForm: () => Fr.get(n)
	});
}, Ir = class {
	constructor({ data: e = {}, columns: t = [], options: n = {}, actions: r = {} } = {}) {
		this.data = e, this.columns = t, this.options = n, this.actions = r;
	}
	render({ targetContainerId: e = "", type: t = "simple", appendPosition: n = "replace", autoHookEvents: r = !0 } = {}) {
		if (!e) return console.warn("[json-to-dom-form v13] Missing targetContainerId in render()."), null;
		let i = qn({
			type: t,
			data: this.data,
			columns: this.columns,
			options: this.options,
			targetHtmlId: e,
			appendPosition: n,
			classToApply: ""
		});
		return r && Y({
			targetContainerId: e,
			form: this
		}), i;
	}
};
// src/v13/index.js
r(Ir);
var Lr = Ir;
export { Ir as Form, Lr as default };

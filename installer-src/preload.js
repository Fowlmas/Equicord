/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

"use strict";

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("installer", {
    runAction: (action, locationPath) => ipcRenderer.invoke("run-action", action, locationPath),
    detectDiscord: () => ipcRenderer.invoke("detect-discord"),
    browseDiscord: () => ipcRenderer.invoke("browse-discord"),
    minimize: () => ipcRenderer.invoke("window-minimize"),
    close: () => ipcRenderer.invoke("window-close")
});

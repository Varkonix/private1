/* global React, ReactDOM */
(function () {
  "use strict";

  const h = React.createElement;
  const DB_NAME = "privadox-db";
  const DB_VERSION = 2;
  const APP_STORE = "app";
  const NOTES_STORE = "notes";
  const FILES_STORE = "files";
  const BODEGA_MEDIA_STORE = "bodega_media";
  const BODEGA_URL_STORE = "bodega_url";
  const DEFAULT_PASSWORD = "3021";
  const DEFAULTS = {
    language: "en",
    theme: "light",
    accent: "#0a84ff",
    inactivityMs: 5 * 60 * 1000,
    fileView: "grid"
  };

  const I18N = {
    en: {
      appName: "Privadox Secure Vault",
      notes: "Notes",
      files: "Files",
      settings: "Settings",
      lock: "Lock",
      password: "Password",
      unlock: "Unlock",
      selectModule: "Select a module",
      enterPassword: "Enter password to continue",
      authError: "Invalid password",
      create: "Create",
      save: "Save",
      delete: "Delete",
      search: "Search",
      title: "Title",
      content: "Content",
      imageUrls: "Image URLs (comma-separated)",
      pinned: "Pinned",
      sortBy: "Sort by",
      date: "Date",
      titleSort: "Title",
      newFolder: "New Folder",
      uploadFiles: "Upload Files",
      grid: "Grid",
      list: "List",
      back: "Back",
      rename: "Rename",
      preview: "Preview",
      close: "Close",
      theme: "Theme",
      language: "Language",
      accent: "Accent",
      inactivity: "Auto-lock timeout (seconds)",
      exportData: "Export Data",
      importData: "Import Data",
      localWarning:
        "Data is stored locally. If browser data is cleared, data may be lost unless exported.",
      custom: "Custom",
      dark: "Dark",
      light: "Light",
      folder: "Folder",
      file: "File",
      size: "Size",
      created: "Created",
      emptyNotes: "No notes yet.",
      emptyFiles: "No files or folders here.",
      lastSaved: "Last saved",
      storageUsage: "Storage usage",
      dropHint: "Drop files here to upload",
      loaded: "Loaded",
      importSuccess: "Import complete"
      ,
      open: "Open",
      edit: "Edit",
      newNote: "New",
      searchFiles: "Search files/folders",
      noMatches: "No matches found.",
      bodega: "Bodega",
      bodegaImagesVideos: "Images & Videos",
      bodegaUrl: "URL",
      bodegaCamera: "Camera",
      bodegaAddMedia: "Add Media",
      bodegaAddUrl: "Add URL",
      bodegaSortNewest: "Newest first",
      bodegaSortLargest: "Largest first",
      bodegaSortSmallest: "Smallest first",
      bodegaDateAdded: "Date added",
      bodegaNoMedia: "No media in bodega yet.",
      bodegaNoUrls: "No URLs saved yet.",
      bodegaOpen: "Open",
      bodegaInviteFriends: "Invite friends",
      bodegaFakeLink: "Private invite link",
      bodegaGenerate: "Generate",
      bodegaCapturePhoto: "Take photo",
      bodegaStartRecord: "Start recording",
      bodegaStopRecord: "Stop recording",
      bodegaCameraHint: "Captured media is saved only inside this app.",
      bodegaVaultWarning:
        "Data is stored locally in your browser. If browser data is cleared, all content may be permanently lost unless backed up."
    },
    es: {
      appName: "Privadox Bóveda Segura",
      notes: "Notas",
      files: "Archivos",
      settings: "Ajustes",
      lock: "Bloquear",
      password: "Contraseña",
      unlock: "Desbloquear",
      selectModule: "Selecciona un módulo",
      enterPassword: "Ingresa la contraseña para continuar",
      authError: "Contraseña inválida",
      create: "Crear",
      save: "Guardar",
      delete: "Eliminar",
      search: "Buscar",
      title: "Título",
      content: "Contenido",
      imageUrls: "URLs de imagen (separadas por coma)",
      pinned: "Fijada",
      sortBy: "Ordenar por",
      date: "Fecha",
      titleSort: "Título",
      newFolder: "Nueva Carpeta",
      uploadFiles: "Subir Archivos",
      grid: "Cuadrícula",
      list: "Lista",
      back: "Atrás",
      rename: "Renombrar",
      preview: "Vista previa",
      close: "Cerrar",
      theme: "Tema",
      language: "Idioma",
      accent: "Acento",
      inactivity: "Tiempo de auto-bloqueo (segundos)",
      exportData: "Exportar Datos",
      importData: "Importar Datos",
      localWarning:
        "Los datos se guardan localmente. Si se borran los datos del navegador, pueden perderse si no se exportan.",
      custom: "Personalizado",
      dark: "Oscuro",
      light: "Claro",
      folder: "Carpeta",
      file: "Archivo",
      size: "Tamaño",
      created: "Creado",
      emptyNotes: "Sin notas todavía.",
      emptyFiles: "No hay archivos o carpetas aquí.",
      lastSaved: "Último guardado",
      storageUsage: "Uso de almacenamiento",
      dropHint: "Suelta archivos aquí para subirlos",
      loaded: "Cargado",
      importSuccess: "Importación completada"
      ,
      open: "Abrir",
      edit: "Editar",
      newNote: "Nueva",
      searchFiles: "Buscar archivos/carpetas",
      noMatches: "No se encontraron resultados.",
      bodega: "Bodega",
      bodegaImagesVideos: "Imágenes y Videos",
      bodegaUrl: "URL",
      bodegaCamera: "Cámara",
      bodegaAddMedia: "Agregar Media",
      bodegaAddUrl: "Agregar URL",
      bodegaSortNewest: "Más nuevos primero",
      bodegaSortLargest: "Más grandes primero",
      bodegaSortSmallest: "Más pequeños primero",
      bodegaDateAdded: "Fecha agregada",
      bodegaNoMedia: "No hay media en bodega todavía.",
      bodegaNoUrls: "No hay URLs guardadas.",
      bodegaOpen: "Abrir",
      bodegaInviteFriends: "Invitar amigos",
      bodegaFakeLink: "Enlace privado de invitación",
      bodegaGenerate: "Generar",
      bodegaCapturePhoto: "Tomar foto",
      bodegaStartRecord: "Iniciar grabación",
      bodegaStopRecord: "Detener grabación",
      bodegaCameraHint: "La captura se guarda solo dentro de esta app.",
      bodegaVaultWarning:
        "Data is stored locally in your browser. If browser data is cleared, all content may be permanently lost unless backed up."
    },
    it: {
      appName: "Privadox Cassaforte Sicura",
      notes: "Note",
      files: "File",
      settings: "Impostazioni",
      lock: "Blocca",
      password: "Password",
      unlock: "Sblocca",
      selectModule: "Seleziona un modulo",
      enterPassword: "Inserisci la password per continuare",
      authError: "Password non valida",
      create: "Crea",
      save: "Salva",
      delete: "Elimina",
      search: "Cerca",
      title: "Titolo",
      content: "Contenuto",
      imageUrls: "URL immagini (separati da virgola)",
      pinned: "In evidenza",
      sortBy: "Ordina per",
      date: "Data",
      titleSort: "Titolo",
      newFolder: "Nuova Cartella",
      uploadFiles: "Carica File",
      grid: "Griglia",
      list: "Lista",
      back: "Indietro",
      rename: "Rinomina",
      preview: "Anteprima",
      close: "Chiudi",
      theme: "Tema",
      language: "Lingua",
      accent: "Accento",
      inactivity: "Timeout blocco automatico (secondi)",
      exportData: "Esporta Dati",
      importData: "Importa Dati",
      localWarning:
        "I dati sono salvati localmente. Se i dati del browser vengono cancellati, potrebbero andare persi se non esportati.",
      custom: "Personalizzato",
      dark: "Scuro",
      light: "Chiaro",
      folder: "Cartella",
      file: "File",
      size: "Dimensione",
      created: "Creato",
      emptyNotes: "Nessuna nota.",
      emptyFiles: "Nessun file o cartella qui.",
      lastSaved: "Ultimo salvataggio",
      storageUsage: "Utilizzo spazio",
      dropHint: "Trascina file qui per caricare",
      loaded: "Caricato",
      importSuccess: "Importazione completata"
      ,
      open: "Apri",
      edit: "Modifica",
      newNote: "Nuova",
      searchFiles: "Cerca file/cartelle",
      noMatches: "Nessun risultato trovato.",
      bodega: "Bodega",
      bodegaImagesVideos: "Immagini e Video",
      bodegaUrl: "URL",
      bodegaCamera: "Camera",
      bodegaAddMedia: "Aggiungi Media",
      bodegaAddUrl: "Aggiungi URL",
      bodegaSortNewest: "Più recenti prima",
      bodegaSortLargest: "Più grandi prima",
      bodegaSortSmallest: "Più piccoli prima",
      bodegaDateAdded: "Data aggiunta",
      bodegaNoMedia: "Nessun media in bodega.",
      bodegaNoUrls: "Nessun URL salvato.",
      bodegaOpen: "Apri",
      bodegaInviteFriends: "Invita amici",
      bodegaFakeLink: "Link invito privato",
      bodegaGenerate: "Genera",
      bodegaCapturePhoto: "Scatta foto",
      bodegaStartRecord: "Avvia registrazione",
      bodegaStopRecord: "Ferma registrazione",
      bodegaCameraHint: "I media catturati restano solo in questa app.",
      bodegaVaultWarning:
        "Data is stored locally in your browser. If browser data is cleared, all content may be permanently lost unless backed up."
    }
  };

  function t(lang, key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(APP_STORE)) db.createObjectStore(APP_STORE);
        if (!db.objectStoreNames.contains(NOTES_STORE)) db.createObjectStore(NOTES_STORE, { keyPath: "id" });
        if (!db.objectStoreNames.contains(FILES_STORE)) db.createObjectStore(FILES_STORE, { keyPath: "id" });
        if (!db.objectStoreNames.contains(BODEGA_MEDIA_STORE)) db.createObjectStore(BODEGA_MEDIA_STORE, { keyPath: "id" });
        if (!db.objectStoreNames.contains(BODEGA_URL_STORE)) db.createObjectStore(BODEGA_URL_STORE, { keyPath: "id" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGet(store, key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, "readonly");
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbPut(store, value, key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, "readwrite");
      const req = key === undefined ? tx.objectStore(store).put(value) : tx.objectStore(store).put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function idbDelete(store, key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, "readwrite");
      const req = tx.objectStore(store).delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGetAll(store) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, "readonly");
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function sha256Hex(input) {
    const data = new TextEncoder().encode(input);
    const hash = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function b64FromBytes(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i += 1) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }

  function bytesFromB64(b64) {
    const str = atob(b64);
    const out = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i += 1) out[i] = str.charCodeAt(i);
    return out;
  }

  async function deriveKey(password, saltBytes) {
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: saltBytes, iterations: 250000, hash: "SHA-256" },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptJson(key, value) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(JSON.stringify(value));
    const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded);
    return { iv: b64FromBytes(iv), data: b64FromBytes(new Uint8Array(encrypted)) };
  }

  async function decryptJson(key, payload) {
    const iv = bytesFromB64(payload.iv);
    const data = bytesFromB64(payload.data);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
    return JSON.parse(new TextDecoder().decode(plain));
  }

  async function encryptBuffer(key, arrayBuffer) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, arrayBuffer);
    return { iv: b64FromBytes(iv), data: b64FromBytes(new Uint8Array(encrypted)) };
  }

  async function decryptBuffer(key, payload) {
    const iv = bytesFromB64(payload.iv);
    const data = bytesFromB64(payload.data);
    return crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  }

  function uid() {
    return (crypto.randomUUID && crypto.randomUUID()) || String(Date.now()) + Math.random().toString(16).slice(2);
  }

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
  }

  function useInactivityLock(enabled, timeoutMs, onLock) {
    React.useEffect(() => {
      if (!enabled) return undefined;
      let timer;
      const reset = () => {
        clearTimeout(timer);
        timer = setTimeout(onLock, timeoutMs);
      };
      const events = ["mousemove", "keydown", "touchstart", "click", "scroll"];
      events.forEach((e) => window.addEventListener(e, reset, { passive: true }));
      reset();
      return () => {
        clearTimeout(timer);
        events.forEach((e) => window.removeEventListener(e, reset));
      };
    }, [enabled, timeoutMs, onLock]);
  }

  function App() {
    const [ready, setReady] = React.useState(false);
    const [settings, setSettings] = React.useState(DEFAULTS);
    const [moduleTarget, setModuleTarget] = React.useState(null);
    const [authed, setAuthed] = React.useState(false);
    const [passwordInput, setPasswordInput] = React.useState("");
    const [authError, setAuthError] = React.useState("");
    const [key, setKey] = React.useState(null);
    const [module, setModule] = React.useState("notes");
    const [notes, setNotes] = React.useState([]);
    const [files, setFiles] = React.useState([]);
    const [bodegaMedia, setBodegaMedia] = React.useState([]);
    const [bodegaUrls, setBodegaUrls] = React.useState([]);
    const [storageInfo, setStorageInfo] = React.useState("");
    const [persistState, setPersistState] = React.useState("");
    const [preview, setPreview] = React.useState(null);
    const [contextMenu, setContextMenu] = React.useState(null);

    const lang = settings.language;
    const tr = React.useCallback((k) => t(lang, k), [lang]);

    useInactivityLock(authed, Number(settings.inactivityMs) || DEFAULTS.inactivityMs, () => {
      setAuthed(false);
      setPasswordInput("");
      setKey(null);
    });

    React.useEffect(() => {
      (async () => {
        const current = { ...DEFAULTS };
        for (const k of ["language", "theme", "accent", "inactivityMs", "fileView"]) {
          const v = await idbGet(APP_STORE, "setting:" + k);
          if (v !== undefined) current[k] = v;
        }
        setSettings(current);
        applyTheme(current);
        const passHash = await idbGet(APP_STORE, "passwordHash");
        if (!passHash) {
          await idbPut(APP_STORE, await sha256Hex(DEFAULT_PASSWORD), "passwordHash");
        }
        const saltStored = await idbGet(APP_STORE, "cryptoSalt");
        if (!saltStored) {
          const salt = crypto.getRandomValues(new Uint8Array(16));
          await idbPut(APP_STORE, b64FromBytes(salt), "cryptoSalt");
        }
        const persistent = await requestPersistentStorage();
        setPersistState(persistent ? "persistent" : "best-effort");
        await refreshStorage(setStorageInfo, tr);
        setReady(true);
      })();
    }, []);

    React.useEffect(() => {
      document.addEventListener("click", () => setContextMenu(null));
      return () => document.removeEventListener("click", () => setContextMenu(null));
    }, []);

    async function login() {
      setAuthError("");
      const hash = await sha256Hex(passwordInput);
      const expected = await idbGet(APP_STORE, "passwordHash");
      if (hash !== expected) {
        setAuthError(tr("authError"));
        return;
      }
      const salt = bytesFromB64(await idbGet(APP_STORE, "cryptoSalt"));
      const derived = await deriveKey(passwordInput, salt);
      setKey(derived);
      setAuthed(true);
      setPasswordInput("");
      setModule(moduleTarget || "notes");
      await loadSecureData(derived);
    }

    async function loadSecureData(cryptoKey) {
      let rawNotes = await idbGetAll(NOTES_STORE);
      let rawFiles = await idbGetAll(FILES_STORE);
      let rawBodegaMedia = await idbGetAll(BODEGA_MEDIA_STORE);
      let rawBodegaUrls = await idbGetAll(BODEGA_URL_STORE);
      if (!rawNotes.length && !rawFiles.length && !rawBodegaMedia.length && !rawBodegaUrls.length) {
        const snapshot = await readLocalSnapshot();
        if (snapshot) {
          for (const n of snapshot.notes || []) await idbPut(NOTES_STORE, n);
          for (const f of snapshot.files || []) await idbPut(FILES_STORE, f);
          for (const m of snapshot.bodegaMedia || []) await idbPut(BODEGA_MEDIA_STORE, m);
          for (const u of snapshot.bodegaUrls || []) await idbPut(BODEGA_URL_STORE, u);
          rawNotes = await idbGetAll(NOTES_STORE);
          rawFiles = await idbGetAll(FILES_STORE);
          rawBodegaMedia = await idbGetAll(BODEGA_MEDIA_STORE);
          rawBodegaUrls = await idbGetAll(BODEGA_URL_STORE);
        }
      }
      const decryptedNotes = [];
      for (const n of rawNotes || []) {
        try {
          const plain = await decryptJson(cryptoKey, n.payload);
          decryptedNotes.push(plain);
        } catch (e) {
          // ignore invalid entries for wrong key/import mismatch
        }
      }
      setNotes(decryptedNotes);
      setFiles(rawFiles || []);
      setBodegaMedia(rawBodegaMedia || []);
      setBodegaUrls(rawBodegaUrls || []);
    }

    async function autoBackupSnapshot(nextSettings) {
      const useSettings = nextSettings || settings;
      const payload = {
        exportedAt: new Date().toISOString(),
        app: {
          language: useSettings.language,
          theme: useSettings.theme,
          accent: useSettings.accent,
          inactivityMs: useSettings.inactivityMs,
          fileView: useSettings.fileView
        },
        notes: await idbGetAll(NOTES_STORE),
        files: await idbGetAll(FILES_STORE),
        bodegaMedia: await idbGetAll(BODEGA_MEDIA_STORE),
        bodegaUrls: await idbGetAll(BODEGA_URL_STORE)
      };
      await writeLocalSnapshot(payload);
    }

    async function persistSettings(next) {
      setSettings(next);
      for (const [k, v] of Object.entries(next)) {
        await idbPut(APP_STORE, v, "setting:" + k);
      }
      applyTheme(next);
      await autoBackupSnapshot(next);
    }

    async function saveNote(note) {
      if (!key) return;
      const now = new Date().toISOString();
      const next = {
        id: note.id || uid(),
        title: note.title || "",
        content: note.content || "",
        images: note.images || [],
        createdAt: note.createdAt || now,
        updatedAt: now,
        pinned: !!note.pinned
      };
      const payload = await encryptJson(key, next);
      await idbPut(NOTES_STORE, { id: next.id, payload });
      setNotes((prev) => {
        const filtered = prev.filter((n) => n.id !== next.id);
        return [next, ...filtered];
      });
      await autoBackupSnapshot();
    }

    async function removeNote(id) {
      await idbDelete(NOTES_STORE, id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      await autoBackupSnapshot();
    }

    async function createFolder(parentFolderId, name) {
      const entry = {
        id: uid(),
        kind: "folder",
        parentFolderId: parentFolderId || null,
        createdAt: new Date().toISOString(),
        namePayload: await encryptJson(key, { name: name || tr("folder") })
      };
      await idbPut(FILES_STORE, entry);
      setFiles((prev) => [entry, ...prev]);
      await autoBackupSnapshot();
    }

    async function uploadFiles(parentFolderId, fileList) {
      const added = [];
      for (const file of fileList) {
        const buf = await file.arrayBuffer();
        added.push({
          id: uid(),
          kind: "file",
          parentFolderId: parentFolderId || null,
          createdAt: new Date().toISOString(),
          size: file.size,
          mimeType: file.type || "application/octet-stream",
          namePayload: await encryptJson(key, { name: file.name }),
          dataPayload: await encryptBuffer(key, buf)
        });
      }
      for (const record of added) await idbPut(FILES_STORE, record);
      setFiles((prev) => [...added, ...prev]);
      await refreshStorage(setStorageInfo, tr);
      await autoBackupSnapshot();
    }

    async function deleteFileEntry(id) {
      const children = files.filter((f) => f.parentFolderId === id);
      for (const child of children) await deleteFileEntry(child.id);
      await idbDelete(FILES_STORE, id);
      setFiles((prev) => prev.filter((f) => f.id !== id));
      await refreshStorage(setStorageInfo, tr);
      await autoBackupSnapshot();
    }

    async function renameEntry(entry, newName) {
      const updated = { ...entry, namePayload: await encryptJson(key, { name: newName }) };
      await idbPut(FILES_STORE, updated);
      setFiles((prev) => prev.map((i) => (i.id === entry.id ? updated : i)));
      await autoBackupSnapshot();
    }

    async function exportData() {
      const payload = {
        exportedAt: new Date().toISOString(),
        app: {
          language: settings.language,
          theme: settings.theme,
          accent: settings.accent,
          inactivityMs: settings.inactivityMs,
          fileView: settings.fileView
        },
        notes: await idbGetAll(NOTES_STORE),
        files: await idbGetAll(FILES_STORE),
        bodegaMedia: await idbGetAll(BODEGA_MEDIA_STORE),
        bodegaUrls: await idbGetAll(BODEGA_URL_STORE)
      };
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "privadox-backup-" + Date.now() + ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    }

    async function importData(file) {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction([NOTES_STORE, FILES_STORE, BODEGA_MEDIA_STORE, BODEGA_URL_STORE], "readwrite");
        tx.objectStore(NOTES_STORE).clear();
        tx.objectStore(FILES_STORE).clear();
        tx.objectStore(BODEGA_MEDIA_STORE).clear();
        tx.objectStore(BODEGA_URL_STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      for (const n of parsed.notes || []) await idbPut(NOTES_STORE, n);
      for (const f of parsed.files || []) await idbPut(FILES_STORE, f);
      for (const m of parsed.bodegaMedia || []) await idbPut(BODEGA_MEDIA_STORE, m);
      for (const u of parsed.bodegaUrls || []) await idbPut(BODEGA_URL_STORE, u);
      if (parsed.app) {
        await persistSettings({ ...settings, ...parsed.app });
      }
      if (key) await loadSecureData(key);
      alert(tr("importSuccess"));
      await refreshStorage(setStorageInfo, tr);
      await autoBackupSnapshot(parsed.app ? { ...settings, ...parsed.app } : settings);
    }

    function onModuleTap(nextModule) {
      setModuleTarget(nextModule);
      if (authed) setModule(nextModule);
    }

    if (!ready) return h("div", { className: "app-shell muted" }, tr("loaded") + "...");

    const rootClass = "app-shell";
    if (!authed) {
      return h("div", { className: rootClass + " landing" }, [
        h("div", { className: "landing-box glass", key: "box" }, [
          h("h1", { className: "title", key: 1 }, tr("appName")),
          h("p", { className: "muted", key: 2 }, tr("selectModule")),
          h("div", { className: "grid-2", key: 3 }, [
            h("button", { className: "btn btn-primary", onClick: () => onModuleTap("notes"), key: "n" }, tr("notes")),
            h("button", { className: "btn btn-primary", onClick: () => onModuleTap("files"), key: "f" }, tr("files")),
            h("button", { className: "btn btn-primary", onClick: () => onModuleTap("bodega"), key: "b" }, tr("bodega"))
          ]),
          moduleTarget &&
            h("div", { key: 4, style: { marginTop: "14px" } }, [
              h("p", { className: "muted", key: "txt" }, tr("enterPassword")),
              h("div", { className: "field", key: "pw" }, [
                h("input", {
                  value: passwordInput,
                  onChange: (e) => setPasswordInput(e.target.value),
                  type: "password",
                  placeholder: tr("password"),
                  onKeyDown: (e) => e.key === "Enter" && login()
                })
              ]),
              authError && h("p", { style: { color: "var(--danger)" }, key: "err" }, authError),
              h("button", { className: "btn btn-primary", onClick: login, key: "unlock" }, tr("unlock"))
            ])
        ])
      ]);
    }

    return h("div", { className: rootClass }, [
      h("header", { className: "topbar glass", key: "top" }, [
        h("div", {
          key: 1
        }, [
          h("h1", { className: "title", key: "h" }, tr("appName")),
          h("div", { className: "muted", key: "m" }, storageInfo + " | " + (persistState === "persistent" ? "Persistent storage enabled" : "Best-effort browser storage"))
        ]),
        h("nav", { className: "nav", key: 2 }, [
          h("button", { className: "btn" + (module === "notes" ? " btn-primary" : ""), onClick: () => setModule("notes"), key: "notes" }, tr("notes")),
          h("button", { className: "btn" + (module === "files" ? " btn-primary" : ""), onClick: () => setModule("files"), key: "files" }, tr("files")),
          h("button", { className: "btn" + (module === "bodega" ? " btn-primary" : ""), onClick: () => setModule("bodega"), key: "bodega" }, tr("bodega")),
          h("button", { className: "btn" + (module === "settings" ? " btn-primary" : ""), onClick: () => setModule("settings"), key: "settings" }, tr("settings")),
          h("button", { className: "btn btn-danger", onClick: () => setAuthed(false), key: "lock" }, tr("lock"))
        ])
      ]),
      module === "notes" &&
        h(NotesModule, { key: "nm", tr, notes, saveNote, removeNote }),
      module === "files" &&
        h(FilesModule, {
          key: "fm",
          tr,
          files,
          settings,
          persistSettings,
          createFolder,
          uploadFiles,
          deleteFileEntry,
          renameEntry,
          setPreview,
          keyMaterial: key,
          contextMenu,
          setContextMenu
        }),
      module === "settings" &&
        h(SettingsModule, {
          key: "sm",
          tr,
          settings,
          persistSettings,
          exportData,
          importData
        }),
      module === "bodega" &&
        h(BodegaModule, {
          key: "bm",
          tr,
          settings,
          persistSettings,
          keyMaterial: key,
          bodegaMedia,
          setBodegaMedia,
          bodegaUrls,
          setBodegaUrls,
          setPreview,
          exportData,
          importData,
          onDataMutated: autoBackupSnapshot
        }),
      preview &&
        h(PreviewModal, {
          key: "pm",
          tr,
          preview,
          onClose: () => setPreview(null),
          keyMaterial: key
        }),
      contextMenu &&
        h("div", {
          className: "context-menu glass",
          key: "ctx",
          style: { top: contextMenu.y + "px", left: contextMenu.x + "px" }
        }, contextMenu.items.map((it) =>
          h(
            "button",
            {
              key: it.label,
              className: "btn btn-ghost",
              style: { width: "100%", marginBottom: "6px" },
              onClick: () => {
                setContextMenu(null);
                it.action();
              }
            },
            it.label
          )
        ))
    ]);
  }

  function NotesModule({ tr, notes, saveNote, removeNote }) {
    const emptyDraft = { title: "", content: "", images: [], pinned: false };
    const [createDraft, setCreateDraft] = React.useState(emptyDraft);
    const [search, setSearch] = React.useState("");
    const [sortBy, setSortBy] = React.useState("date");
    const [touchStartX, setTouchStartX] = React.useState(null);
    const [editingNote, setEditingNote] = React.useState(null);
    const [editDraft, setEditDraft] = React.useState(emptyDraft);

    React.useEffect(() => {
      if (!editingNote) return;
      const timeout = setTimeout(() => {
        saveNote({ ...editingNote, ...editDraft, id: editingNote.id });
      }, 650);
      return () => clearTimeout(timeout);
    }, [editDraft, editingNote]);

    const filtered = notes
      .filter((n) => {
        const q = search.toLowerCase();
        return !q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        if (sortBy === "title") return a.title.localeCompare(b.title);
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });

    async function createNote() {
      if (!createDraft.title.trim() && !createDraft.content.trim()) return;
      await saveNote({ ...createDraft, id: null, createdAt: null });
      setCreateDraft(emptyDraft);
    }

    function openNoteEditor(note) {
      setEditingNote(note);
      setEditDraft({ ...note });
    }

    async function saveEditedNote() {
      if (!editingNote) return;
      await saveNote({ ...editingNote, ...editDraft, id: editingNote.id });
    }

    return h("section", { className: "layout" }, [
      h("div", { className: "card glass", key: "left" }, [
        h("p", { className: "muted", key: "new-label" }, tr("create")),
        h("div", { className: "field", key: 1 }, [h("label", null, tr("title")), h("input", { value: createDraft.title, onChange: (e) => setCreateDraft({ ...createDraft, title: e.target.value }) })]),
        h("div", { className: "field", key: 2 }, [
          h("label", null, tr("content")),
          h("textarea", { rows: 7, value: createDraft.content, onChange: (e) => setCreateDraft({ ...createDraft, content: e.target.value }) })
        ]),
        h("div", { className: "field", key: 3 }, [
          h("label", null, tr("imageUrls")),
          h("input", {
            value: (createDraft.images || []).join(","),
            onChange: (e) => setCreateDraft({ ...createDraft, images: e.target.value.split(",").map((i) => i.trim()).filter(Boolean) })
          })
        ]),
        h("label", { key: 5 }, [
          h("input", {
            type: "checkbox",
            checked: !!createDraft.pinned,
            onChange: (e) => setCreateDraft({ ...createDraft, pinned: e.target.checked })
          }),
          " " + tr("pinned")
        ]),
        h("div", { className: "grid-2", key: 4 }, [
          h("button", { className: "btn btn-primary", onClick: createNote, key: "create" }, tr("create")),
          h("button", { className: "btn btn-ghost", onClick: () => setCreateDraft(emptyDraft), key: "new" }, tr("newNote"))
        ])
      ]),
      h("div", { className: "card glass", key: "right", style: { overflow: "visible" } }, [
        h("div", { className: "grid-2", key: 1 }, [
          h("div", { className: "field", key: "s" }, [h("label", null, tr("search")), h("input", { value: search, onChange: (e) => setSearch(e.target.value) })]),
          h("div", { className: "field", key: "o" }, [
            h("label", null, tr("sortBy")),
            h("select", { value: sortBy, onChange: (e) => setSortBy(e.target.value) }, [
              h("option", { value: "date", key: "d" }, tr("date")),
              h("option", { value: "title", key: "t" }, tr("titleSort"))
            ])
          ])
        ]),
        h(
          "div",
          { className: "notes-list", key: 2 },
          filtered.length
            ? filtered.map((n) =>
                h(
                  "article",
                  {
                    className: "note-card glass",
                    key: n.id,
                    onClick: () => openNoteEditor(n),
                    onTouchStart: (e) => setTouchStartX(e.touches[0].clientX),
                    onTouchEnd: async (e) => {
                      if (touchStartX && touchStartX - e.changedTouches[0].clientX > 80) {
                        await removeNote(n.id);
                      }
                    }
                  },
                  [
                    n.pinned && h("span", { className: "badge", key: "b" }, tr("pinned")),
                    h("h3", { className: "note-title", key: "t" }, n.title || "(untitled)"),
                    h("p", { className: "note-content", key: "c" }, n.content.slice(0, 220)),
                    h("p", { className: "hint", key: "d" }, tr("lastSaved") + ": " + new Date(n.updatedAt).toLocaleString()),
                    h("div", { className: "grid-2", key: "a" }, [
                      h("button", { className: "btn", onClick: (e) => (e.stopPropagation(), openNoteEditor(n)), key: "e" }, tr("edit")),
                      h("button", { className: "btn btn-danger", onClick: (e) => (e.stopPropagation(), removeNote(n.id)), key: "x" }, tr("delete"))
                    ])
                  ]
                )
              )
            : [h("p", { className: "muted", key: "empty" }, tr("emptyNotes"))]
        ),
        editingNote &&
          h("div", {
            className: "landing",
            key: "note-modal",
            style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 50 }
          }, [
            h("div", { className: "landing-box glass", key: "box", style: { textAlign: "left", width: "min(640px, 94vw)", maxHeight: "86vh", overflow: "auto", padding: "14px" } }, [
              h("h3", { key: "title" }, tr("edit") + ": " + (editingNote.title || "(untitled)")),
              h("div", { className: "field", key: "et" }, [h("label", null, tr("title")), h("input", { value: editDraft.title || "", onChange: (e) => setEditDraft({ ...editDraft, title: e.target.value }) })]),
              h("div", { className: "field", key: "ec" }, [h("label", null, tr("content")), h("textarea", { rows: 5, value: editDraft.content || "", onChange: (e) => setEditDraft({ ...editDraft, content: e.target.value }) })]),
              h("div", { className: "field", key: "ei" }, [
                h("label", null, tr("imageUrls")),
                h("input", {
                  value: (editDraft.images || []).join(","),
                  onChange: (e) => setEditDraft({ ...editDraft, images: e.target.value.split(",").map((i) => i.trim()).filter(Boolean) })
                })
              ]),
              h("label", { key: "ep" }, [
                h("input", {
                  type: "checkbox",
                  checked: !!editDraft.pinned,
                  onChange: (e) => setEditDraft({ ...editDraft, pinned: e.target.checked })
                }),
                " " + tr("pinned")
              ]),
              h("div", { className: "grid-2", key: "actions", style: { position: "sticky", bottom: 0, background: "var(--surface)", paddingTop: "8px" } }, [
                h("button", { className: "btn btn-primary", onClick: saveEditedNote, key: "save" }, tr("save")),
                h("button", { className: "btn", onClick: () => setEditingNote(null), key: "close" }, tr("close"))
              ])
            ])
          ])
      ])
    ]);
  }

  function FilesModule({
    tr,
    files,
    settings,
    persistSettings,
    createFolder,
    uploadFiles,
    deleteFileEntry,
    renameEntry,
    setPreview,
    keyMaterial,
    contextMenu,
    setContextMenu
  }) {
    const [currentFolder, setCurrentFolder] = React.useState(null);
    const [displayEntries, setDisplayEntries] = React.useState([]);
    const [fileSearch, setFileSearch] = React.useState("");

    React.useEffect(() => {
      (async () => {
        const query = fileSearch.trim().toLowerCase();
        const source = query ? files : files.filter((f) => f.parentFolderId === currentFolder);
        const hydrated = [];
        for (const e of source) {
          const decrypted = await decryptJson(keyMaterial, e.namePayload);
          const plainName = decrypted.name || "";
          if (!query || plainName.toLowerCase().includes(query)) {
            hydrated.push({ ...e, plainName });
          }
        }
        hydrated.sort((a, b) => {
          if (a.kind !== b.kind) return a.kind === "folder" ? -1 : 1;
          return a.plainName.localeCompare(b.plainName);
        });
        setDisplayEntries(hydrated);
      })();
    }, [files, currentFolder, keyMaterial, fileSearch]);

    const breadcrumbs = [];
    let pointer = currentFolder;
    while (pointer) {
      const f = files.find((x) => x.id === pointer);
      if (!f) break;
      breadcrumbs.unshift(f);
      pointer = f.parentFolderId;
    }

    async function showPreview(entry) {
      if (entry.kind !== "file") return;
      const plainName = (await decryptJson(keyMaterial, entry.namePayload)).name;
      setPreview({ ...entry, plainName });
    }

    function onRightClick(event, entry) {
      event.preventDefault();
      setContextMenu({
        x: event.clientX,
        y: event.clientY,
        items: [
          { label: tr("preview"), action: () => showPreview(entry) },
          {
            label: tr("rename"),
            action: async () => {
              const newName = prompt(tr("rename"), entry.plainName);
              if (newName) await renameEntry(entry, newName);
            }
          },
          { label: tr("delete"), action: () => deleteFileEntry(entry.id) }
        ]
      });
    }

    return h("section", { className: "card glass" }, [
      h("div", { className: "grid-2", key: 1 }, [
        h("div", { className: "crumbs", key: "crumbs" }, [
          h("button", { className: "btn", onClick: () => setCurrentFolder(null), key: "root" }, "/"),
          ...breadcrumbs.map((b) =>
            h("button", {
              className: "btn btn-ghost",
              key: b.id,
              onClick: () => setCurrentFolder(b.id),
              children: b.id.slice(0, 6)
            })
          )
        ]),
        h("div", { className: "nav", key: "actions" }, [
          h("button", { className: "btn", onClick: () => persistSettings({ ...settings, fileView: "grid" }), key: "grid" }, tr("grid")),
          h("button", { className: "btn", onClick: () => persistSettings({ ...settings, fileView: "list" }), key: "list" }, tr("list")),
          h("button", { className: "btn", onClick: async () => createFolder(currentFolder, prompt(tr("newFolder"), tr("folder"))), key: "nf" }, tr("newFolder")),
          h("label", { className: "btn btn-primary", key: "up" }, [
            tr("uploadFiles"),
            h("input", {
              type: "file",
              multiple: true,
              style: { display: "none" },
              onChange: async (e) => {
                await uploadFiles(currentFolder, e.target.files || []);
                e.target.value = "";
              }
            })
          ])
        ])
      ]),
      h("div", { className: "field", key: "search-files", style: { marginTop: "10px" } }, [
        h("label", null, tr("searchFiles")),
        h("input", { value: fileSearch, onChange: (e) => setFileSearch(e.target.value), placeholder: tr("searchFiles") })
      ]),
      h("p", { className: "hint", key: 2 }, tr("dropHint")),
      h(
        "div",
        {
          className: settings.fileView === "grid" ? "files-grid" : "file-list",
          key: 3,
          onDragOver: (e) => e.preventDefault(),
          onDrop: async (e) => {
            e.preventDefault();
            const list = e.dataTransfer.files;
            if (list && list.length) await uploadFiles(currentFolder, list);
          }
        },
        displayEntries.length
          ? displayEntries.map((entry) =>
              h(
                "article",
                {
                  className: "file-item glass",
                  key: entry.id,
                  onContextMenu: (e) => onRightClick(e, entry),
                  onClick: () => (entry.kind === "folder" ? setCurrentFolder(entry.id) : showPreview(entry))
                },
                [
                  h("strong", { key: "n" }, entry.plainName),
                  h("span", { className: "muted", key: "k" }, entry.kind === "folder" ? tr("folder") : tr("file")),
                  entry.kind === "file" &&
                    h("span", { className: "hint", key: "s" }, tr("size") + ": " + formatSize(entry.size || 0)),
                  h("div", { className: "nav", key: "a" }, [
                    h("button", { className: "btn btn-ghost", onClick: (e) => (e.stopPropagation(), showPreview(entry)), key: "p" }, tr("preview")),
                    h("button", { className: "btn btn-danger", onClick: (e) => (e.stopPropagation(), deleteFileEntry(entry.id)), key: "d" }, tr("delete"))
                  ])
                ]
              )
            )
          : [h("p", { className: "muted", key: "empty" }, fileSearch.trim() ? tr("noMatches") : tr("emptyFiles"))]
      )
    ]);
  }

  function BodegaModule({
    tr,
    settings,
    persistSettings,
    keyMaterial,
    bodegaMedia,
    setBodegaMedia,
    bodegaUrls,
    setBodegaUrls,
    setPreview,
    exportData,
    importData,
    onDataMutated
  }) {
    const [tab, setTab] = React.useState("media");
    const [sortBy, setSortBy] = React.useState("newest");
    const [showSettings, setShowSettings] = React.useState(false);
    const [urlInput, setUrlInput] = React.useState("");
    const [inviteLink, setInviteLink] = React.useState("");
    const [stream, setStream] = React.useState(null);
    const [recorder, setRecorder] = React.useState(null);
    const [recording, setRecording] = React.useState(false);
    const videoRef = React.useRef(null);

    React.useEffect(() => () => {
      if (stream) stream.getTracks().forEach((t) => t.stop());
    }, [stream]);

    React.useEffect(() => {
      if (videoRef.current && stream) videoRef.current.srcObject = stream;
    }, [stream]);

    async function addMediaFiles(fileList) {
      const next = [];
      for (const f of fileList) {
        const encrypted = await encryptBuffer(keyMaterial, await f.arrayBuffer());
        const record = {
          id: uid(),
          kind: "media",
          mediaType: f.type || "application/octet-stream",
          size: f.size || 0,
          createdAt: new Date().toISOString(),
          namePayload: await encryptJson(keyMaterial, { name: f.name || "media" }),
          dataPayload: encrypted
        };
        await idbPut(BODEGA_MEDIA_STORE, record);
        next.push(record);
      }
      if (next.length) {
        setBodegaMedia((prev) => [...next, ...prev]);
        if (onDataMutated) await onDataMutated();
      }
    }

    async function addUrlEntry() {
      const value = urlInput.trim();
      if (!value) return;
      const record = {
        id: uid(),
        createdAt: new Date().toISOString(),
        payload: await encryptJson(keyMaterial, { url: value })
      };
      await idbPut(BODEGA_URL_STORE, record);
      setBodegaUrls((prev) => [record, ...prev]);
      setUrlInput("");
      if (onDataMutated) await onDataMutated();
    }

    async function deleteMedia(id) {
      await idbDelete(BODEGA_MEDIA_STORE, id);
      setBodegaMedia((prev) => prev.filter((m) => m.id !== id));
      if (onDataMutated) await onDataMutated();
    }

    async function deleteUrl(id) {
      await idbDelete(BODEGA_URL_STORE, id);
      setBodegaUrls((prev) => prev.filter((u) => u.id !== id));
      if (onDataMutated) await onDataMutated();
    }

    async function openCamera() {
      if (stream) return;
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
    }

    async function capturePhoto() {
      if (!videoRef.current) return;
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 1280;
      canvas.height = video.videoHeight || 720;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
      if (!blob) return;
      const file = new File([blob], "capture-" + Date.now() + ".jpg", { type: "image/jpeg" });
      await addMediaFiles([file]);
      setTab("media");
    }

    async function startRecording() {
      if (!stream || recording) return;
      const chunks = [];
      const mr = new MediaRecorder(stream, { mimeType: "video/webm" });
      mr.ondataavailable = (e) => e.data && chunks.push(e.data);
      mr.onstop = async () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        const file = new File([blob], "recording-" + Date.now() + ".webm", { type: "video/webm" });
        await addMediaFiles([file]);
        setTab("media");
      };
      setRecorder(mr);
      mr.start();
      setRecording(true);
    }

    function stopRecording() {
      if (!recorder) return;
      recorder.stop();
      setRecording(false);
    }

    const [hydratedMedia, setHydratedMedia] = React.useState([]);
    const [hydratedUrls, setHydratedUrls] = React.useState([]);

    React.useEffect(() => {
      (async () => {
        const out = [];
        for (const item of bodegaMedia) {
          try {
            const dec = await decryptJson(keyMaterial, item.namePayload);
            out.push({ ...item, plainName: dec.name || "media" });
          } catch (e) {}
        }
        out.sort((a, b) => {
          if (sortBy === "largest") return (b.size || 0) - (a.size || 0);
          if (sortBy === "smallest") return (a.size || 0) - (b.size || 0);
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        setHydratedMedia(out);
      })();
    }, [bodegaMedia, keyMaterial, sortBy]);

    React.useEffect(() => {
      (async () => {
        const out = [];
        for (const item of bodegaUrls) {
          try {
            const dec = await decryptJson(keyMaterial, item.payload);
            out.push({ ...item, plainUrl: dec.url || "" });
          } catch (e) {}
        }
        out.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setHydratedUrls(out);
      })();
    }, [bodegaUrls, keyMaterial]);

    function invite() {
      setInviteLink("https://local-vault/invite/" + uid().slice(0, 16));
    }

    return h("section", { className: "card glass" }, [
      h("div", { className: "topbar glass", key: "head", style: { marginBottom: "10px" } }, [
        h("h2", { className: "title", key: "t" }, tr("bodega")),
        h("button", { className: "btn", key: "s", onClick: () => setShowSettings(true) }, "⚙")
      ]),
      h("div", { className: "nav", key: "tabs", style: { marginBottom: "10px" } }, [
        h("button", { className: "btn" + (tab === "media" ? " btn-primary" : ""), onClick: () => setTab("media"), key: "m" }, tr("bodegaImagesVideos")),
        h("button", { className: "btn" + (tab === "url" ? " btn-primary" : ""), onClick: () => setTab("url"), key: "u" }, tr("bodegaUrl")),
        h("button", { className: "btn" + (tab === "camera" ? " btn-primary" : ""), onClick: () => setTab("camera"), key: "c" }, tr("bodegaCamera"))
      ]),
      tab === "media" &&
        h("div", { key: "media" }, [
          h("div", { className: "nav", key: "actions", style: { marginBottom: "10px" } }, [
            h("label", { className: "btn btn-primary", key: "add" }, [
              "+ " + tr("bodegaAddMedia"),
              h("input", {
                type: "file",
                accept: "image/*,video/*",
                multiple: true,
                style: { display: "none" },
                onChange: async (e) => {
                  await addMediaFiles(e.target.files || []);
                  e.target.value = "";
                }
              })
            ]),
            h("select", { value: sortBy, onChange: (e) => setSortBy(e.target.value), key: "sort" }, [
              h("option", { value: "newest" }, tr("bodegaSortNewest")),
              h("option", { value: "largest" }, tr("bodegaSortLargest")),
              h("option", { value: "smallest" }, tr("bodegaSortSmallest"))
            ])
          ]),
          h(
            "div",
            { className: "files-grid", key: "list" },
            hydratedMedia.length
              ? hydratedMedia.map((item, idx) =>
                  h("article", {
                    className: "file-item glass",
                    key: item.id,
                    onClick: () =>
                      setPreview({
                        ...item,
                        plainName: item.plainName,
                        mimeType: item.mediaType,
                        navItems: hydratedMedia.map((m) => ({ ...m, mimeType: m.mediaType })),
                        navIndex: idx
                      })
                  }, [
                    h(BodegaMediaThumb, { key: "thumb", item, keyMaterial }),
                    h("strong", { key: "n" }, item.plainName),
                    h("span", { className: "hint", key: "s" }, formatSize(item.size || 0)),
                    h("span", { className: "hint", key: "d" }, new Date(item.createdAt).toLocaleString()),
                    h("div", { className: "nav", key: "a" }, [
                      h("button", {
                        className: "btn btn-ghost",
                        onClick: (e) => {
                          e.stopPropagation();
                          setPreview({
                            ...item,
                            plainName: item.plainName,
                            mimeType: item.mediaType,
                            navItems: hydratedMedia.map((m) => ({ ...m, mimeType: m.mediaType })),
                            navIndex: idx
                          });
                        },
                        key: "p"
                      }, tr("preview")),
                      h("button", { className: "btn btn-danger", onClick: (e) => (e.stopPropagation(), deleteMedia(item.id)), key: "x" }, tr("delete"))
                    ])
                  ])
                )
              : [h("p", { className: "muted", key: "empty" }, tr("bodegaNoMedia"))]
          )
        ]),
      tab === "url" &&
        h("div", { key: "url" }, [
          h("div", { className: "nav", style: { marginBottom: "10px" }, key: "add" }, [
            h("input", {
              value: urlInput,
              onChange: (e) => setUrlInput(e.target.value),
              placeholder: "https://example.com",
              style: { flex: 1, minWidth: "260px" }
            }),
            h("button", { className: "btn btn-primary", onClick: addUrlEntry }, "+ " + tr("bodegaAddUrl"))
          ]),
          h(
            "div",
            { className: "file-list", key: "rows" },
            hydratedUrls.length
              ? hydratedUrls.map((u) =>
                  h("div", { className: "file-item glass", key: u.id }, [
                    h("a", { href: u.plainUrl, target: "_blank", rel: "noreferrer noopener", key: "u" }, u.plainUrl),
                    h("span", { className: "hint", key: "d" }, tr("bodegaDateAdded") + ": " + new Date(u.createdAt).toLocaleString()),
                    h("button", { className: "btn btn-danger", onClick: () => deleteUrl(u.id), key: "x" }, tr("delete"))
                  ])
                )
              : [h("p", { className: "muted", key: "empty" }, tr("bodegaNoUrls"))]
          )
        ]),
      tab === "camera" &&
        h("div", { key: "cam" }, [
          h("p", { className: "hint", key: "hint" }, tr("bodegaCameraHint")),
          h("div", { className: "nav", key: "cam-actions", style: { marginBottom: "10px" } }, [
            h("button", { className: "btn", onClick: openCamera, key: "open" }, tr("bodegaOpen")),
            h("button", { className: "btn btn-primary", onClick: capturePhoto, key: "photo" }, tr("bodegaCapturePhoto")),
            !recording
              ? h("button", { className: "btn", onClick: startRecording, key: "rec" }, tr("bodegaStartRecord"))
              : h("button", { className: "btn btn-danger", onClick: stopRecording, key: "stop" }, tr("bodegaStopRecord"))
          ]),
          h("video", { ref: videoRef, autoPlay: true, playsInline: true, muted: true, className: "preview", style: { maxHeight: "56vh" } })
        ]),
      showSettings &&
        h("div", { className: "landing", style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 60 }, key: "set-modal" }, [
          h("div", { className: "landing-box glass", style: { width: "min(720px, 96vw)", textAlign: "left" } }, [
            h("h3", null, tr("settings")),
            h("div", { className: "warning" }, tr("bodegaVaultWarning")),
            h("div", { className: "grid-3", style: { marginTop: "10px" } }, [
              h("div", { className: "field" }, [
                h("label", null, tr("language")),
                h("select", { value: settings.language, onChange: (e) => persistSettings({ ...settings, language: e.target.value }) }, [
                  h("option", { value: "en" }, "English"),
                  h("option", { value: "es" }, "Español")
                ])
              ]),
              h("div", { className: "field" }, [
                h("label", null, tr("theme")),
                h("select", { value: settings.theme, onChange: (e) => persistSettings({ ...settings, theme: e.target.value }) }, [
                  h("option", { value: "light" }, tr("light")),
                  h("option", { value: "dark" }, tr("dark"))
                ])
              ]),
              h("div", { className: "field" }, [
                h("label", null, tr("bodegaInviteFriends")),
                h("button", { className: "btn", onClick: invite }, tr("bodegaGenerate"))
              ])
            ]),
            inviteLink && h("p", { className: "hint" }, tr("bodegaFakeLink") + ": " + inviteLink),
            h("div", { className: "nav", style: { marginTop: "10px" } }, [
              h("button", { className: "btn btn-primary", onClick: exportData }, tr("exportData")),
              h("label", { className: "btn" }, [
                tr("importData"),
                h("input", {
                  type: "file",
                  accept: "application/json",
                  style: { display: "none" },
                  onChange: (e) => e.target.files[0] && importData(e.target.files[0])
                })
              ]),
              h("button", { className: "btn", onClick: () => setShowSettings(false) }, tr("close"))
            ])
          ])
        ])
    ]);
  }

  function BodegaMediaThumb({ item, keyMaterial }) {
    const [url, setUrl] = React.useState("");
    React.useEffect(() => {
      let current = "";
      (async () => {
        try {
          const buff = await decryptBuffer(keyMaterial, item.dataPayload);
          const blob = new Blob([buff], { type: item.mediaType });
          current = URL.createObjectURL(blob);
          setUrl(current);
        } catch (e) {}
      })();
      return () => {
        if (current) URL.revokeObjectURL(current);
      };
    }, [item.id, keyMaterial]);
    if (!url) return h("div", { className: "hint" }, "...");
    if ((item.mediaType || "").startsWith("image/")) {
      return h("img", { src: url, loading: "lazy", className: "preview", style: { maxHeight: "140px", marginBottom: "6px" } });
    }
    if ((item.mediaType || "").startsWith("video/")) {
      return h("video", { src: url, preload: "metadata", className: "preview", style: { maxHeight: "140px", marginBottom: "6px" } });
    }
    return h("div", { className: "hint" }, item.mediaType || "file");
  }

  function PreviewModal({ tr, preview, onClose, keyMaterial }) {
    const [url, setUrl] = React.useState("");
    const [textContent, setTextContent] = React.useState("");
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const videoRef = React.useRef(null);
    const activeItem = preview && preview.navItems ? preview.navItems[currentIndex] : preview;
    const canNavigate = !!(preview && preview.navItems && preview.navItems.length > 1);
    const navTotal = preview && preview.navItems ? preview.navItems.length : 1;
    const playbackRates = [0.5, 1, 1.25, 1.5, 2];

    React.useEffect(() => {
      setCurrentIndex(preview && preview.navItems ? preview.navIndex || 0 : 0);
    }, [preview]);

    React.useEffect(() => {
      let objectUrl = "";
      (async () => {
        if (!activeItem || !activeItem.dataPayload) return;
        const buff = await decryptBuffer(keyMaterial, activeItem.dataPayload);
        const blob = new Blob([buff], { type: activeItem.mimeType });
        if ((activeItem.mimeType || "").startsWith("text/")) {
          setTextContent(await blob.text());
        } else {
          setTextContent("");
        }
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })();
      return () => {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
      };
    }, [activeItem, keyMaterial]);
    if (!preview) return null;
    const isImage = activeItem && activeItem.mimeType && activeItem.mimeType.startsWith("image/");
    const isVideo = activeItem && activeItem.mimeType && activeItem.mimeType.startsWith("video/");
    const isPdf = activeItem && activeItem.mimeType === "application/pdf";
    const isText = activeItem && activeItem.mimeType && activeItem.mimeType.startsWith("text/");

    function setRate(rate) {
      if (videoRef.current) videoRef.current.playbackRate = rate;
    }

    async function toggleFullscreen() {
      if (!videoRef.current) return;
      if (!document.fullscreenElement) {
        await videoRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    }

    return h("div", { className: "landing", style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 50 } }, [
      h("div", { className: "landing-box glass", key: 1, style: { width: "min(980px, 96vw)", maxHeight: "92vh", overflow: "auto", textAlign: "left" } }, [
        h("h3", { key: "h" }, activeItem.plainName),
        canNavigate &&
          h("div", { className: "nav", key: "nav-arrows", style: { marginBottom: "8px" } }, [
            h("button", { className: "btn", onClick: () => setCurrentIndex((i) => (i - 1 + navTotal) % navTotal), key: "left" }, "<"),
            h("span", { className: "hint", key: "position" }, String(currentIndex + 1) + " / " + String(navTotal)),
            h("button", { className: "btn", onClick: () => setCurrentIndex((i) => (i + 1) % navTotal), key: "right" }, ">")
          ]),
        isImage && h("img", { className: "preview", src: url, key: "img" }),
        isVideo &&
          h("div", { key: "video-wrap" }, [
            h("video", { ref: videoRef, className: "preview", src: url, controls: true, key: "video" }),
            h("div", { className: "nav", key: "video-controls", style: { marginTop: "8px" } }, [
              ...playbackRates.map((rate) =>
                h("button", { className: "btn btn-ghost", onClick: () => setRate(rate), key: "r" + rate }, rate + "x")
              ),
              h("button", { className: "btn", onClick: toggleFullscreen, key: "full" }, "Fullscreen")
            ])
          ]),
        isPdf &&
          h("iframe", {
            key: "pdf",
            src: url,
            title: activeItem.plainName,
            style: { width: "100%", height: "72vh", border: 0, borderRadius: "12px", background: "#fff" }
          }),
        isText &&
          h(
            "pre",
            {
              key: "text",
              style: {
                maxHeight: "70vh",
                overflow: "auto",
                textAlign: "left",
                whiteSpace: "pre-wrap",
                background: "rgba(148,163,184,0.12)",
                borderRadius: "12px",
                padding: "10px"
              }
            },
            textContent || ""
          ),
        !isImage && !isVideo && !isPdf && !isText && h("p", { className: "muted", key: "no-prev" }, tr("preview") + " not available for this file type."),
        h("a", { href: url, download: activeItem.plainName, key: "dl", style: { display: "inline-block", marginTop: "8px" } }, "Download file"),
        h("button", { className: "btn", onClick: onClose, style: { marginTop: "10px" }, key: "c" }, tr("close"))
      ])
    ]);
  }

  function SettingsModule({ tr, settings, persistSettings, exportData, importData }) {
    return h("section", { className: "card glass settings-row" }, [
      h("div", { className: "warning", key: "w" }, tr("localWarning")),
      h("div", { className: "grid-3", key: "s1" }, [
        h("div", { className: "field", key: "theme" }, [
          h("label", null, tr("theme")),
          h(
            "select",
            {
              value: settings.theme,
              onChange: (e) => persistSettings({ ...settings, theme: e.target.value })
            },
            [
              h("option", { value: "light", key: "l" }, tr("light")),
              h("option", { value: "dark", key: "d" }, tr("dark")),
              h("option", { value: "custom", key: "c" }, tr("custom"))
            ]
          )
        ]),
        h("div", { className: "field", key: "lang" }, [
          h("label", null, tr("language")),
          h("select", { value: settings.language, onChange: (e) => persistSettings({ ...settings, language: e.target.value }) }, [
            h("option", { value: "en", key: "en" }, "English (US)"),
            h("option", { value: "es", key: "es" }, "Español"),
            h("option", { value: "it", key: "it" }, "Italiano")
          ])
        ]),
        h("div", { className: "field", key: "accent" }, [
          h("label", null, tr("accent")),
          h("input", {
            type: "color",
            value: settings.accent,
            onChange: (e) => persistSettings({ ...settings, accent: e.target.value })
          })
        ])
      ]),
      h("div", { className: "field", key: "timeout" }, [
        h("label", null, tr("inactivity")),
        h("input", {
          type: "number",
          min: 15,
          value: Math.floor((settings.inactivityMs || 60000) / 1000),
          onChange: (e) => persistSettings({ ...settings, inactivityMs: Math.max(15000, Number(e.target.value) * 1000) })
        })
      ]),
      h("div", { className: "nav", key: "ops" }, [
        h("button", { className: "btn btn-primary", onClick: exportData, key: "ex" }, tr("exportData")),
        h("label", { className: "btn", key: "im" }, [
          tr("importData"),
          h("input", {
            type: "file",
            accept: "application/json",
            style: { display: "none" },
            onChange: (e) => e.target.files[0] && importData(e.target.files[0])
          })
        ])
      ])
    ]);
  }

  function applyTheme(settings) {
    const root = document.documentElement;
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = settings.theme === "dark" || (settings.theme === "custom" && prefersDark);
    root.style.setProperty("--accent", settings.accent || "#0a84ff");
    root.style.setProperty("--bg", dark ? "#0b1020" : "#f5f7fb");
    root.style.setProperty("--surface", dark ? "rgba(23, 34, 56, 0.78)" : "rgba(255,255,255,0.85)");
    root.style.setProperty("--surface-solid", dark ? "#172238" : "#ffffff");
    root.style.setProperty("--text", dark ? "#e5edf9" : "#0f172a");
    root.style.setProperty("--muted", dark ? "#b6c4de" : "#475569");
  }

  async function refreshStorage(setStorageInfo, tr) {
    if (!navigator.storage || !navigator.storage.estimate) return;
    const estimate = await navigator.storage.estimate();
    setStorageInfo(tr("storageUsage") + ": " + formatSize(estimate.usage || 0) + " / " + formatSize(estimate.quota || 0));
  }

  async function requestPersistentStorage() {
    if (!navigator.storage || !navigator.storage.persist) return false;
    try {
      return await navigator.storage.persist();
    } catch (e) {
      return false;
    }
  }

  async function writeLocalSnapshot(payload) {
    if (!navigator.storage || !navigator.storage.getDirectory) return false;
    try {
      const root = await navigator.storage.getDirectory();
      const fileHandle = await root.getFileHandle("privadox-auto-backup.json", { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(JSON.stringify(payload));
      await writable.close();
      return true;
    } catch (e) {
      return false;
    }
  }

  async function readLocalSnapshot() {
    if (!navigator.storage || !navigator.storage.getDirectory) return null;
    try {
      const root = await navigator.storage.getDirectory();
      const fileHandle = await root.getFileHandle("privadox-auto-backup.json");
      const file = await fileHandle.getFile();
      return JSON.parse(await file.text());
    } catch (e) {
      return null;
    }
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }

  ReactDOM.createRoot(document.getElementById("app")).render(h(App));
})();

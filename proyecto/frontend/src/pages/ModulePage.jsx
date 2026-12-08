import { useEffect, useMemo, useState } from "react";
import { Check, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { createRecord, deleteRecord, getRecords, updateRecord } from "../services/api";

const modules = {
  personas: {
    title: "Personas atendidas",
    eyebrow: "ATENCIÓN Y ACOMPAÑAMIENTO",
    description: "Un registro respetuoso para dar continuidad a la atención de cada familia.",
    singular: "persona",
    newLabel: "Nueva persona",
    searchHint: "Buscar por nombre, municipio o contacto…",
    columns: [
      { key: "full_name", label: "Persona", secondary: "municipality" },
      { key: "phone", label: "Teléfono" }, { key: "email", label: "Correo" }, { key: "case_count", label: "Expedientes" },
    ],
    fields: [
      { name: "full_name", label: "Nombre completo", required: true, onlyLetters: true, placeholder: "Nombre y apellidos" },
      { name: "phone", label: "Teléfono de contacto", type: "tel", required: true, placeholder: "10 dígitos" },
      { name: "email", label: "Correo electrónico", type: "email", required: true, placeholder: "persona@correo.com" },
      { name: "municipality", label: "Municipio o comunidad", required: true },
      { name: "notes", label: "Notas de atención", type: "textarea", required: true, wide: true },
    ],
  },
  profesionales: {
    title: "Equipo jurídico",
    eyebrow: "PERSONAS PROFESIONALES",
    description: "Administra al equipo que brinda orientación, asesoría y seguimiento.",
    singular: "profesional",
    newLabel: "Nuevo profesional",
    searchHint: "Buscar por nombre, área o contacto…",
    columns: [
      { key: "full_name", label: "Profesional", secondary: "position" },
      { key: "phone", label: "Teléfono" }, { key: "email", label: "Correo" }, { key: "case_count", label: "Expedientes" },
    ],
    fields: [
      { name: "full_name", label: "Nombre completo", required: true, onlyLetters: true },
      { name: "position", label: "Área o función", required: true },
      { name: "email", label: "Correo institucional", type: "email", required: true },
      { name: "phone", label: "Teléfono de contacto", type: "tel", required: true, placeholder: "10 dígitos" },
    ],
  },
  expedientes: {
    title: "Expedientes",
    eyebrow: "GESTIÓN Y SEGUIMIENTO",
    description: "Organiza la atención jurídica y revisa el avance de cada solicitud.",
    singular: "expediente",
    newLabel: "Nuevo expediente",
    searchHint: "Buscar folio, persona, asunto o estado…",
    columns: [
      { key: "folio", label: "Folio" }, { key: "title", label: "Asunto", secondary: "case_type" },
      { key: "person_name", label: "Persona atendida" }, { key: "professional_name", label: "Responsable" },
      { key: "status", label: "Estado" }, { key: "priority", label: "Prioridad" },
    ],
    fields: [
      { name: "person_id", label: "Persona atendida", type: "select", source: "personas", required: true },
      { name: "assigned_to_id", label: "Profesional responsable", type: "select", source: "profesionales", required: true },
      { name: "title", label: "Asunto del expediente", required: true },
      { name: "case_type", label: "Tipo de atención", type: "select", required: true, options: ["Orientación jurídica", "Pensión alimenticia", "Convivencia familiar", "Patria potestad", "Trabajo social", "Canalización", "Otro"], required: true },
      { name: "status", label: "Estado", type: "select", required: true, options: ["Abierto", "En valoración", "En seguimiento", "Concluido", "Canalizado"], required: true },
      { name: "priority", label: "Prioridad", type: "select", required: true, options: ["Baja", "Media", "Alta"] },
      { name: "opened_at", label: "Fecha de apertura", type: "date", required: true, minToday: true },
      { name: "next_action", label: "Próximo seguimiento", type: "date", required: true, minToday: true, minField: "opened_at" },
      { name: "summary", label: "Nota de seguimiento", type: "textarea", wide: true, required: true },
    ],
  },
  citas: {
    title: "Agenda de atención",
    eyebrow: "CITAS Y SEGUIMIENTO",
    description: "Coordina las próximas sesiones y ten a la mano cada detalle.",
    singular: "cita",
    newLabel: "Nueva cita",
    searchHint: "Buscar por persona, profesional o tipo de cita…",
    columns: [
      { key: "start_at", label: "Fecha y hora" }, { key: "person_name", label: "Persona atendida" },
      { key: "professional_name", label: "Profesional" }, { key: "appointment_type", label: "Tipo de atención" },
      { key: "status", label: "Estado" },
    ],
    fields: [
      { name: "person_id", label: "Persona atendida", type: "select", source: "personas", required: true },
      { name: "professional_id", label: "Profesional", type: "select", source: "profesionales", required: true },
      { name: "case_id", label: "Expediente relacionado", type: "select", source: "expedientes", required: true },
      { name: "start_at", label: "Fecha y hora", type: "datetime-local", required: true, minToday: true, required: true },
      { name: "appointment_type", label: "Motivo de atención", type: "select", required: true, options: ["Primera asesoría", "Orientación", "Seguimiento", "Revisión de documentos", "Canalización", "Otro"], required: true },
      { name: "status", label: "Estado", type: "select", required: true, options: ["Programada", "Por confirmar", "Atendida", "Cancelada"], required: true },
      { name: "notes", label: "Notas para la cita", type: "textarea", wide: true, required: true },
    ],
  },
};

const relationLabels = {
  personas: (item) => item.full_name,
  profesionales: (item) => `${item.full_name} · ${item.position}`,
  expedientes: (item) => `${item.title} · ${item.person_name}`,
};

function initialForm(config, record) {
  return Object.fromEntries(config.fields.map(({ name, type }) => {
    let value = record?.[name] ?? "";
    if (type === "datetime-local" && value) value = String(value).slice(0, 16);
    return [name, value];
  }));
}

function formatDate(value) {
  if (!value) return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: value.includes("T") ? "short" : undefined }).format(parsed);
}

export default function ModulePage({ resource }) {
  const config = modules[resource];
  const [items, setItems] = useState([]);
  const [relations, setRelations] = useState({});
  const [search, setSearch] = useState("");
  const [dialog, setDialog] = useState(null);
  const [form, setForm] = useState({});
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  async function reload() {
    const result = await getRecords(resource);
    setItems(result.items);
  }

  useEffect(() => {
    let active = true;
    setLoading(true);
    const sources = [...new Set(config.fields.filter((field) => field.source).map((field) => field.source))];
    Promise.all([
      getRecords(resource),
      ...sources.map(async (source) => [source, (await getRecords(source)).items]),
    ]).then(([result, ...sourceResults]) => {
      if (!active) return;
      setItems(result.items);
      setRelations(Object.fromEntries(sourceResults));
    }).catch((error) => {
      if (active) setNotice({ type: "error", text: error.message });
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [resource, config]);

  const filteredItems = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("es");
    if (!term) return items;
    return items.filter((item) => Object.values(item).some((value) => String(value ?? "").toLocaleLowerCase("es").includes(term)));
  }, [items, search]);

  function openDialog(record = null) {
    setDialog(record ? { mode: "edit", record } : { mode: "create", record: null });
    setForm(initialForm(config, record));
    setNotice(null);
  }

  function updateField(name, value) {
    setForm((current) => {
      const updated = { ...current, [name]: value };
      if (resource === "expedientes" && name === "opened_at" && updated.next_action && value > updated.next_action) {
        updated.next_action = "";
      }
      if (resource === "citas" && name === "person_id") {
        const relatedCases = (relations.expedientes || []).filter((item) => String(item.person_id) === String(value));
        const activeCase = relatedCases.find((item) => !["Concluido", "Canalizado"].includes(item.status)) || relatedCases[0];
        updated.case_id = activeCase?.id || "";
        if (activeCase?.assigned_to_id) updated.professional_id = activeCase.assigned_to_id;
        updated.appointment_type = activeCase ? "Seguimiento" : "Primera asesoría";
        updated.status = updated.status || "Programada";
      }
      if (resource === "citas" && name === "case_id" && value) {
        const selectedCase = (relations.expedientes || []).find((item) => String(item.id) === String(value));
        if (selectedCase?.assigned_to_id) updated.professional_id = selectedCase.assigned_to_id;
      }
      return updated;
    });
  }

  async function handleSave(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const values = Object.fromEntries(config.fields.map((field) => [
        field.name,
        field.source && form[field.name] !== "" ? Number(form[field.name]) : field.source ? null : form[field.name] ?? "",
      ]));
      if (dialog.mode === "edit") await updateRecord(resource, dialog.record.id, values);
      else await createRecord(resource, values);
      await reload();
      setDialog(null);
      setNotice({ type: "success", text: `${config.singular} ${dialog.mode === "edit" ? "actualizada" : "registrada"} correctamente.` });
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(record) {
    const name = record.full_name || record.title || record.appointment_type;
    if (!window.confirm(`¿Eliminar ${config.singular} “${name}”? Esta acción no se puede deshacer.`)) return;
    setBusy(true);
    try {
      await deleteRecord(resource, record.id);
      await reload();
      setNotice({ type: "success", text: "El registro se eliminó correctamente." });
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    } finally {
      setBusy(false);
    }
  }

  function renderField(field) {
    const value = form[field.name] ?? "";
    const common = {
      id: field.name,
      value,
      required: field.required,
      placeholder: field.placeholder || "",
      disabled: busy,
      onChange: (event) => updateField(field.name, event.target.value),
    };
    if (field.type === "textarea") return <textarea {...common} rows={3} />;
    if (field.type === "select") {
      let options = field.source ? relations[field.source] || [] : field.options.map((label) => ({ id: label, label }));
      if (field.name === "case_id" && form.person_id) options = options.filter((item) => String(item.person_id) === String(form.person_id));
      return <select {...common}><option value="">{field.placeholder || "Selecciona una opción"}</option>{options.map((item) => <option key={item.id} value={item.id}>{field.source ? relationLabels[field.source](item) : item.label}</option>)}</select>;
    }
    const todayMin = field.type === "datetime-local"
      ? `${new Date().toLocaleDateString("en-CA")}T${new Date().toTimeString().slice(0, 5)}`
      : new Date().toLocaleDateString("en-CA");

    const minDate = (field.minField && form[field.minField])
      ? form[field.minField]
      : (field.minToday && !dialog?.record ? todayMin : undefined);

    return (
      <input
        {...common}
        type={field.type || "text"}
        min={minDate}
        maxLength={field.type === "tel" ? 10 : undefined}
        onInput={(event) => {
          if (field.type === "tel") event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10);
          if (field.onlyLetters) event.target.value = event.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, "");
        }}
      />
    );
  }

  return (
    <div className="module-page">
      <div className="module-intro"><div><span className="eyebrow"><span className="eyebrow-dot" /> {config.eyebrow}</span><h1>{config.title}</h1><p>{config.description}</p></div><button className="button-primary" onClick={() => openDialog()}><Plus size={17} /> {config.newLabel}</button></div>
      {notice && <div className={`notice notice-${notice.type}`} role="status"><span>{notice.text}</span><button onClick={() => setNotice(null)} aria-label="Cerrar"><X size={16} /></button></div>}
      <section className="surface-card records-card">
        <div className="records-toolbar"><div><h2>Directorio</h2><span>{items.length} {items.length === 1 ? "registro" : "registros"}</span></div><label className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={config.searchHint} /></label></div>
        {loading ? <div className="empty-state">Cargando registros…</div> : filteredItems.length === 0 ? <div className="empty-state"><div className="empty-icon"><Search size={22} /></div><h3>{items.length ? "No encontramos resultados" : "Todavía no hay registros"}</h3><p>{items.length ? "Prueba con otro nombre o palabra clave." : `Agrega una ${config.singular} para comenzar.`}</p><button className="button-soft" onClick={() => openDialog()}><Plus size={16} /> {config.newLabel}</button></div> : (
          <div className="table-scroll"><table className="data-table"><thead><tr>{config.columns.map((column) => <th key={column.key}>{column.label}</th>)}<th>Acciones</th></tr></thead><tbody>
            {filteredItems.map((item) => <tr key={item.id}>{config.columns.map((column) => <td key={column.key}>{column.secondary ? <div className="primary-cell"><strong>{item[column.key] || "Sin asignar"}</strong><span>{item[column.secondary] || "Sin detalle"}</span></div> : column.key === "start_at" || column.key === "opened_at" ? formatDate(item[column.key]) : column.key === "status" || column.key === "priority" ? <span className="status-chip">{item[column.key]}</span> : item[column.key] ?? "—"}</td>)}<td><div className="row-actions"><button className="row-action" onClick={() => openDialog(item)} aria-label={`Editar ${config.singular}`}><Pencil size={16} /></button><button className="row-action danger-action" onClick={() => handleDelete(item)} disabled={busy} aria-label={`Eliminar ${config.singular}`}><Trash2 size={16} /></button></div></td></tr>)}
          </tbody></table></div>
        )}
      </section>
      {dialog && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) setDialog(null); }}><section className="form-modal" role="dialog" aria-modal="true"><div className="modal-heading"><div><span className="eyebrow">{dialog.mode === "edit" ? "ACTUALIZAR REGISTRO" : "NUEVA ATENCIÓN"}</span><h2>{dialog.mode === "edit" ? `Editar ${config.singular}` : `Registrar ${config.singular}`}</h2><p>Los campos con * son obligatorios.</p></div><button className="icon-button" onClick={() => setDialog(null)} disabled={busy} aria-label="Cerrar"><X size={20} /></button></div><form onSubmit={handleSave}><div className="form-grid">{config.fields.map((field) => <div className={`form-field ${field.wide ? "field-wide" : ""}`} key={field.name}><label htmlFor={field.name}>{field.label}{field.required && <span className="required-star"> *</span>}</label>{renderField(field)}</div>)}</div><div className="modal-actions"><button type="button" className="button-quiet" onClick={() => setDialog(null)} disabled={busy}>Cancelar</button><button type="submit" className="button-primary" disabled={busy}>{busy ? "Guardando…" : <><Check size={16} /> Guardar {config.singular}</>}</button></div>{notice?.type === "error" && <div className="modal-inline-error" role="alert">{notice.text}</div>}</form></section></div>}
    </div>
  );
}

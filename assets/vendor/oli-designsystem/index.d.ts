/** Cleanup releases only components initialized by the corresponding call. */
export type Cleanup = () => void;
export type Scope = Document | Element | DocumentFragment | null;
export function initOJ(root?: Scope): Cleanup;
export function initAppHeaders(root?: Scope): Cleanup;
export interface SidebarOptions {
  /** Override data-oj-sidebar-storage-key for this scope. Null disables storage. */
  storageKey?: string | null;
}
export interface SidebarChangeDetail {
  collapsed: boolean;
}
export function initSidebars(root?: Scope, options?: SidebarOptions): Cleanup;
/** Returns true only if an initialized sidebar changed state. */
export function setSidebarCollapsed(
  sidebar: Element,
  collapsed: boolean,
): boolean;
export type Theme = 'light' | 'dark';
export type ThemeRoot = Document | Element | null;
export type ThemeChangeSource = 'init' | 'toggle' | 'system' | 'storage';
export interface ThemeOptions {
  /** Defaults to 'oj-theme'. Use null to disable persistence and storage sync. */
  storageKey?: string | null;
  /** Defaults to the system preference when no valid saved choice exists. */
  defaultTheme?: 'system' | Theme;
}
export interface ThemeChangeDetail {
  theme: Theme;
  source: ThemeChangeSource;
}
export const DEFAULT_THEME_STORAGE_KEY: 'oj-theme';
/** Apply a resolved theme synchronously before paint, without registering listeners. */
export function applyTheme(root?: ThemeRoot, options?: ThemeOptions): Theme;
/** Enhance toggles in one explicit scope; cleanup retains the current theme. */
export function initTheme(root?: ThemeRoot, options?: ThemeOptions): Cleanup;
export function initTabs(root?: Scope): Cleanup;
export function initDropdowns(root?: Scope): Cleanup;
export interface AboutPanelLabels {
  version?: string | null;
  author?: string | null;
  license?: string | null;
  website?: string | null;
  sourceCode?: string | null;
}
interface AboutContent {
  appName: string;
  logo?: string | null;
  /** Defaults to an empty alt value beside the application name. */
  logoAlt?: string | null;
  version?: string | null;
  description?: string | null;
  author?: string | null;
  license?: string | null;
  document?: Document;
}
type AboutOpener = (url: string) => void | Promise<void>;
type AboutActions =
  | {
      website?: '' | null;
      sourceCode?: '' | null;
      onOpenExternal?: AboutOpener;
    }
  | {
      website?: string | null;
      sourceCode?: string | null;
      /** Required when website or sourceCode is configured. The host opens the URL. */
      onOpenExternal: AboutOpener;
    };
export type AboutPanelConfig = AboutContent &
  AboutActions & {
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    labels?: AboutPanelLabels | null;
  };
export interface AboutPanelHandle {
  node: HTMLElement;
  /** Release action listeners; the consumer retains the node and its content. */
  dispose(): void;
}
export interface AboutPanelOpenErrorDetail {
  url: string;
  error: unknown;
}
export function createAboutPanel(config: AboutPanelConfig): AboutPanelHandle;
/** Fixed labels, icons, layout and button order shared by all applications. */
export type AboutModalConfig = AboutContent &
  AboutActions & {
    /** Language of the standard metadata and action labels. Defaults to English. */
    language?: AppLanguage;
    /** Optional CSS color applied only to this dialog through --oj-accent. */
    accent?: string | null;
  };
export interface AboutModalHandle {
  node: HTMLDialogElement;
  /** Mount node first. Focus returns to trigger, or the active element by default. */
  open(trigger?: HTMLElement | null): HTMLDialogElement;
  close(): void;
  /** Close, restore focus and release owned handlers. Leaves node for host removal. */
  dispose(): void;
}
export function createAboutModal(config: AboutModalConfig): AboutModalHandle;
export type AppLanguage = 'en' | 'de';
export interface AppSettingsConfig {
  appName: string;
  logo: string;
  version?: string | null;
  /** Theme scope and owner of the view. Defaults to the current document. */
  root?: Document | Element;
  /** Used when the root has no existing initTheme controller. */
  theme?: ThemeOptions;
  /** Fallback when no language was saved. Defaults to the scope language or English. */
  defaultLanguage?: AppLanguage;
  /** Defaults to 'oj-language'. Use null to disable language storage. */
  languageStorageKey?: string | null;
  /** Open an existing host About view instead of the included AboutModal. */
  onAbout?: (trigger: HTMLButtonElement) => void;
}
export interface LanguageChangeDetail {
  language: AppLanguage;
}
export interface AppSettingsHandle {
  node: HTMLElement;
  language(): AppLanguage;
  /** Release listeners and close the owned dialog before removing node. */
  dispose(): void;
}
export function createAppSettings(config: AppSettingsConfig): AppSettingsHandle;
export interface MultiselectOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface MultiselectLabels {
  placeholder?: string;
  search?: string;
  searchPlaceholder?: string;
  reset?: string;
  empty?: string;
  noResults?: string;
}
export interface MultiselectConfig {
  label: string;
  options?: readonly MultiselectOption[];
  value?: readonly string[];
  description?: string;
  labels?: MultiselectLabels;
  formatSelection?: (options: MultiselectOption[]) => string;
  disabled?: boolean;
  /** Optional name for native checkbox form entries. */
  name?: string;
  /** Owner document; defaults to globalThis.document. Does not mount the node. */
  document?: Document;
}
export interface MultiselectChangeDetail {
  value: string[];
  options: MultiselectOption[];
  source: 'input' | 'reset' | 'api' | 'options';
}
export interface MultiselectUpdateOptions {
  /** Default false. Emit oj:change only if the selected values change. */
  emit?: boolean;
}
export interface MultiselectHandle {
  node: HTMLDivElement;
  value(): string[];
  setValue(value: readonly string[], options?: MultiselectUpdateOptions): void;
  setOptions(
    options: readonly MultiselectOption[],
    update?: MultiselectUpdateOptions,
  ): void;
  /** Mount node before opening. */
  open(): void;
  close(): void;
  /** Close and release owned listeners. Call before removing node. Idempotent. */
  dispose(): void;
}
export function createMultiselect(config: MultiselectConfig): MultiselectHandle;
export function initTooltips(root?: Scope): Cleanup;
export function initCountUps(root?: Scope): Cleanup;
export function initVideoPreviews(root?: Scope): Cleanup;
export function initDialogs(root?: Scope): Cleanup;
export interface DialogOptions {
  root?: Scope;
  trigger?: HTMLElement;
}
export function openDialog(
  dialog: HTMLDialogElement | string,
  options?: DialogOptions,
): HTMLDialogElement;
export function closeDialog(
  dialog: HTMLDialogElement | string,
  returnValue?: string,
  options?: Pick<DialogOptions, 'root'>,
): HTMLDialogElement;
export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'primary' | 'danger';
  root?: Scope;
}
export function confirmDialog(options: ConfirmOptions): Promise<boolean>;
export interface ToastOptions {
  type?: 'info' | 'success' | 'warning' | 'danger' | 'error';
  /** Milliseconds; 0 keeps the notification until dismissed. */
  duration?: number;
  root?: Scope;
  dismissLabel?: string;
}
export interface ToastHandle {
  element: HTMLElement;
  dismiss(): void;
}
export function toast(message: string, options?: ToastOptions): ToastHandle;
export interface TabChangeDetail {
  tab: HTMLElement;
  panel: HTMLElement | null;
  index: number;
}
export interface DropdownDetail {
  trigger: HTMLElement;
  menu: HTMLElement;
}
export interface MenuSelectDetail {
  item: HTMLElement;
  value: string;
}
export interface DialogDetail {
  dialog: HTMLDialogElement;
  returnValue: string;
}

type SettingsModalProps = {
  open: boolean;
  onClose: () => void;
  theme: "light" | "dark";
  onChangeTheme: (theme: "light" | "dark") => void;
};

export function SettingsModal({
  open,
  onClose,
  theme,
  onChangeTheme,
}: SettingsModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-sm p-5">
        <h2 className="text-base font-semibold mb-3">Settings</h2>
        <div className="space-y-3 text-sm">
          <div className="space-y-2">
            <div className="text-xs font-medium text-gray-500">
              Theme
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onChangeTheme("light")}
                className={`flex-1 px-3 py-2 rounded-lg border text-xs ${
                  theme === "light"
                    ? "border-blue-500 bg-blue-50 text-blue-600"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme("dark")}
                className={`flex-1 px-3 py-2 rounded-lg border text-xs ${
                  theme === "dark"
                    ? "border-blue-500 bg-blue-50 text-blue-600"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                Dark
              </button>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-sm rounded-full bg-gray-100 hover:bg-gray-200"
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
}

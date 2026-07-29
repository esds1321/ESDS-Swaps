"use client";

interface Props {
  checked: boolean;
  onChange: (value: boolean) => void;
}

export default function PrivacyCheckbox({
  checked,
  onChange,
}: Props) {
  return (
    <label className="flex items-center gap-3 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) =>
          onChange(e.target.checked)
        }
      />

      <span>
        I agree to the Privacy Policy and Terms of Service
      </span>
    </label>
  );
}
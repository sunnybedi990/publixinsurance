"use client";

import { ReactElement, cloneElement, useState } from "react";
import { FormField } from "./ServiceForm";

type Props = {
  label: string;
  required?: boolean;
  children: ReactElement<React.InputHTMLAttributes<HTMLInputElement>>;
};

export default function TbdFormField({ label, required, children }: Props) {
  const [tbd, setTbd] = useState(false);

  return (
    <FormField label={label} required={required}>
      <div className="space-y-2">
        {tbd
          ? cloneElement(children, {
              disabled: true,
              required: false,
              value: "",
              placeholder: "TBD — will provide later",
              className:
                (children.props.className || "") +
                " bg-gray-100 text-gray-400 cursor-not-allowed",
            })
          : children}
        {tbd && (
          <input type="hidden" name={children.props.name} value="TBD" />
        )}
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={tbd}
            onChange={(e) => setTbd(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-500">Don&apos;t know yet</span>
        </label>
      </div>
    </FormField>
  );
}

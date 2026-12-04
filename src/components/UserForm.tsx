import { useEffect, useRef, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { initialValues, steps, userSchema } from "../schema";
import type { FieldErrors } from "react-hook-form";
import type { FormField, FormValues } from "../schema";
import FormUserDetails from "./FormUserDetails";
import FormPersonalDetails from "./FormPersonalDetails";
import Confirm from "./Confirm";
import Success from "./Success";
import Panel from "./Panel";
import StepProgress from "./StepProgress";

export function UserForm() {
  const [step, setStep] = useState(1);
  const methods = useForm<FormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: initialValues,
    mode: "onTouched"
  });

  const content = useRef<HTMLDivElement>(null);
  const previousStep = useRef(step);

  // Move focus to the new step's heading (not on first render) so keyboard
  // and screen reader users land on the new content.
  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      content.current?.querySelector<HTMLElement>("h2")?.focus();
    }
  }, [step]);

  // Validate only the current step's fields before moving on. Advance only if
  // still on `from`, so a double submit cannot skip the next step's validation.
  const goNext = (from: number, fields: FormField[]) => async () => {
    if (await methods.trigger(fields, { shouldFocus: true })) {
      setStep(s => (s === from ? s + 1 : s));
    }
  };

  // Go back to previous step
  const prevStep = () => setStep(s => s - 1);

  // Full-schema validation on the final step
  // If it fails, return to the first step that has an error so it is visible.
  const submit = methods.handleSubmit(
    () => setStep(4),
    (errors: FieldErrors<FormValues>) => {
      const failed = ([1, 2] as const).find(
        key => steps[key].some(field => field in errors)
      );
      if (failed) setStep(failed);
    }
  );

  const renderStep = () => {
    switch (step) {
      case 1:
        return <FormUserDetails onNext={goNext(1, steps[1])} />;

      case 2:
        return (
          <FormPersonalDetails
            onNext={goNext(2, steps[2])}
            prevStep={prevStep}
          />
        );

      case 3:
        return <Confirm onSubmit={submit} prevStep={prevStep} />;

      case 4:
        return <Success />;

      default:
        return null;
    }
  };

  return (
    <FormProvider {...methods}>
      <Panel>
        <StepProgress activeStep={step - 1} />
        <div ref={content}>{renderStep()}</div>
      </Panel>
    </FormProvider>
  );
}

export default UserForm;

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  completionSchema,
  type CompletionFormValues,
} from '../model/completionSchema';

import { FormField } from '../../../shared/ui/form/FormField';
import { FormActions } from '../../../shared/ui/form/FormActions';
import './WorkoutCompletionForm.scss';

interface WorkoutCompletionFormProps {
  onComplete: (data: CompletionFormValues) => void;
  onCancel: () => void;
}

export function WorkoutCompletionForm({
  onComplete,
  onCancel,
}: WorkoutCompletionFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CompletionFormValues>({
    resolver: zodResolver(completionSchema),
    defaultValues: {
      durationMinutes: 30,
      sets: 3,
      reps: 12,
      notes: '',
    },
  });

  const submitForm = (data: CompletionFormValues) => {
    onComplete(data);
    reset();
  };

  return (
    <form
      className="completion-form"
      onSubmit={handleSubmit(submitForm)}
      noValidate
    >
      <h3 className="completion-form__title">Complete workout</h3>

      <FormField
        id="completion-duration"
        label="Duration (minutes)"
        error={errors.durationMinutes?.message}
        className="completion-form__field"
        errorClassName="completion-form__error"
      >
        <input
          id="completion-duration"
          type="number"
          min="1"
          max="600"
          {...register('durationMinutes', { valueAsNumber: true })}
        />
      </FormField>

      <FormField
        id="completion-sets"
        label="Sets"
        error={errors.sets?.message}
        className="completion-form__field"
        errorClassName="completion-form__error"
      >
        <input
          id="completion-sets"
          type="number"
          min="1"
          max="30"
          {...register('sets', { valueAsNumber: true })}
        />
      </FormField>

      <FormField
        id="completion-reps"
        label="Repetitions"
        error={errors.reps?.message}
        className="completion-form__field"
        errorClassName="completion-form__error"
      >
        <input
          id="completion-reps"
          type="number"
          min="1"
          max="300"
          {...register('reps', { valueAsNumber: true })}
        />
      </FormField>

      <FormField
        id="completion-notes"
        label="Notes (optional)"
        error={errors.notes?.message}
        className="completion-form__field"
        errorClassName="completion-form__error"
      >
        <textarea
          id="completion-notes"
          rows={3}
          placeholder="How did your workout go?"
          {...register('notes')}
        />
      </FormField>

      <FormActions className="completion-form__actions">
        <button
          className="completion-form__submit"
          type="submit"
          disabled={isSubmitting}
        >
          Save completion
        </button>

        <button
          className="completion-form__cancel"
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </FormActions>
    </form>
  );
}

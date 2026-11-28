import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  completionSchema,
  type CompletionFormValues,
} from '../model/completionSchema';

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

      <div className="completion-form__field">
        <label htmlFor="completion-duration">
          Duration (minutes)
        </label>
        <input
          id="completion-duration"
          type="number"
          min="1"
          max="600"
          {...register('durationMinutes', { valueAsNumber: true })}
        />
        {errors.durationMinutes && (
          <p className="completion-form__error">
            {errors.durationMinutes.message}
          </p>
        )}
      </div>

      <div className="completion-form__field">
        <label htmlFor="completion-sets">Sets</label>
        <input
          id="completion-sets"
          type="number"
          min="1"
          max="30"
          {...register('sets', { valueAsNumber: true })}
        />
        {errors.sets && (
          <p className="completion-form__error">
            {errors.sets.message}
          </p>
        )}
      </div>

      <div className="completion-form__field">
        <label htmlFor="completion-reps">Repetitions</label>
        <input
          id="completion-reps"
          type="number"
          min="1"
          max="300"
          {...register('reps', { valueAsNumber: true })}
        />
        {errors.reps && (
          <p className="completion-form__error">
            {errors.reps.message}
          </p>
        )}
      </div>

      <div className="completion-form__field">
        <label htmlFor="completion-notes">Notes (optional)</label>
        <textarea
          id="completion-notes"
          rows={3}
          placeholder="How did your workout go?"
          {...register('notes')}
        />
        {errors.notes && (
          <p className="completion-form__error">
            {errors.notes.message}
          </p>
        )}
      </div>

      <div className="completion-form__actions">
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
      </div>
    </form>
  );
}

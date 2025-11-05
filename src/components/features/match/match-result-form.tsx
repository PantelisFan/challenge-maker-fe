/**
 * MatchResultForm Component
 * 
 * Form for reporting match results with score inputs and winner selection.
 * Includes validation for non-negative integers.
 * 
 * Requirements: 7.2, 7.3, 11.1, 11.2, 7.5
 */

import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import type { Match, MatchResult } from '@/types/match.types';

interface MatchResultFormProps {
  match: Match;
  participant1Name?: string;
  participant2Name?: string;
  onSubmit: (result: MatchResult) => Promise<void>;
  onCancel?: () => void;
}

interface MatchResultFormData {
  participant1Score: number;
  participant2Score: number;
  winnerId: string;
}

/**
 * Validation schema for match result form
 * Requirements: 7.2, 7.5, 11.1, 11.2
 */
const matchResultSchema = yup.object({
  participant1Score: yup
    .number()
    .required('Score is required')
    .integer('Score must be a whole number')
    .min(0, 'Score cannot be negative')
    .typeError('Score must be a number'),
  participant2Score: yup
    .number()
    .required('Score is required')
    .integer('Score must be a whole number')
    .min(0, 'Score cannot be negative')
    .typeError('Score must be a number'),
  winnerId: yup
    .string()
    .required('Winner must be selected')
    .test('valid-winner', 'Winner must be one of the participants', function (value) {
      const { participant1Id, participant2Id } = this.options.context as Match;
      return value === participant1Id || value === participant2Id;
    }),
});

/**
 * MatchResultForm component for reporting match results
 */
export function MatchResultForm({
  match,
  participant1Name = 'Participant 1',
  participant2Name = 'Participant 2',
  onSubmit,
  onCancel,
}: MatchResultFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [formData, setFormData] = useState<MatchResultFormData | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<MatchResultFormData>({
    resolver: yupResolver(matchResultSchema),
    context: match,
    defaultValues: {
      participant1Score: match.participant1Score ?? 0,
      participant2Score: match.participant2Score ?? 0,
      winnerId: match.winnerId ?? '',
    },
  });

  const participant1Score = watch('participant1Score');
  const participant2Score = watch('participant2Score');

  /**
   * Handle form submission with confirmation dialog
   */
  const handleFormSubmit = (data: MatchResultFormData) => {
    setFormData(data);
    setShowConfirmDialog(true);
  };

  /**
   * Confirm and submit the result
   */
  const handleConfirmSubmit = async () => {
    if (!formData) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        participant1Score: formData.participant1Score,
        participant2Score: formData.participant2Score,
        winnerId: formData.winnerId,
      });
      setShowConfirmDialog(false);
    } catch (error) {
      console.error('Failed to submit match result:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Cancel confirmation dialog
   */
  const handleCancelConfirm = () => {
    setShowConfirmDialog(false);
    setFormData(null);
  };

  if (!match.participant1Id || !match.participant2Id) {
    return (
      <Alert severity="warning">
        Both participants must be assigned before reporting results.
      </Alert>
    );
  }

  return (
    <>
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
        {/* Score Inputs */}
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <Controller
            name="participant1Score"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={`${participant1Name} Score`}
                type="number"
                fullWidth
                error={!!errors.participant1Score}
                helperText={errors.participant1Score?.message}
                inputProps={{
                  min: 0,
                  step: 1,
                }}
                onChange={(e) => field.onChange(parseInt(e.target.value, 10) || 0)}
              />
            )}
          />

          <Controller
            name="participant2Score"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={`${participant2Name} Score`}
                type="number"
                fullWidth
                error={!!errors.participant2Score}
                helperText={errors.participant2Score?.message}
                inputProps={{
                  min: 0,
                  step: 1,
                }}
                onChange={(e) => field.onChange(parseInt(e.target.value, 10) || 0)}
              />
            )}
          />
        </Box>

        {/* Winner Selection */}
        <FormControl component="fieldset" error={!!errors.winnerId} sx={{ mb: 3 }}>
          <FormLabel component="legend">Select Winner</FormLabel>
          <Controller
            name="winnerId"
            control={control}
            render={({ field }) => (
              <RadioGroup {...field}>
                <FormControlLabel
                  value={match.participant1Id}
                  control={<Radio />}
                  label={`${participant1Name} (Score: ${participant1Score ?? 0})`}
                />
                <FormControlLabel
                  value={match.participant2Id}
                  control={<Radio />}
                  label={`${participant2Name} (Score: ${participant2Score ?? 0})`}
                />
              </RadioGroup>
            )}
          />
          {errors.winnerId && (
            <Typography variant="caption" color="error" sx={{ mt: 1 }}>
              {errors.winnerId.message}
            </Typography>
          )}
        </FormControl>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          {onCancel && (
            <Button variant="outlined" onClick={onCancel} disabled={isSubmitting}>
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
          >
            Submit Result
          </Button>
        </Box>
      </Box>

      {/* Confirmation Dialog */}
      <Dialog
        open={showConfirmDialog}
        onClose={handleCancelConfirm}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Confirm Match Result</DialogTitle>
        <DialogContent>
          <Typography variant="body1" gutterBottom>
            Please confirm the match result:
          </Typography>
          <Box sx={{ mt: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
            <Typography variant="body2">
              <strong>{participant1Name}:</strong> {formData?.participant1Score ?? 0}
            </Typography>
            <Typography variant="body2">
              <strong>{participant2Name}:</strong> {formData?.participant2Score ?? 0}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              <strong>Winner:</strong>{' '}
              {formData?.winnerId === match.participant1Id
                ? participant1Name
                : participant2Name}
            </Typography>
          </Box>
          <Alert severity="info" sx={{ mt: 2 }}>
            This action will update the match result and advance the winner to the
            next round if applicable.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelConfirm} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirmSubmit}
            variant="contained"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

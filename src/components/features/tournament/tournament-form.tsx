import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box,
  TextField,
  Button,
  Typography,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Switch,
  Paper,
  MenuItem,
  Select,
  InputLabel,
  FormHelperText,
  Stack,
} from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import {
  EmojiEvents as SingleEliminationIcon,
  ViewModule as DoubleEliminationIcon,
  TableChart as RoundRobinIcon,
  Shuffle as SwissIcon,
} from '@mui/icons-material';

import { tournamentSchema, type TournamentFormData } from '@/utils/validation-schemas';
import type { TournamentFormat } from '@/types';

interface TournamentFormProps {
  onSubmit: (data: TournamentFormData) => void;
  isSubmitting?: boolean;
  defaultValues?: Partial<TournamentFormData>;
}

const formatOptions: Array<{
  value: TournamentFormat;
  label: string;
  icon: React.ReactNode;
  description: string;
}> = [
  {
    value: 'single-elimination',
    label: 'Single Elimination',
    icon: <SingleEliminationIcon />,
    description: 'Lose once and you\'re out',
  },
  {
    value: 'double-elimination',
    label: 'Double Elimination',
    icon: <DoubleEliminationIcon />,
    description: 'Two chances to stay in',
  },
  {
    value: 'round-robin',
    label: 'Round Robin',
    icon: <RoundRobinIcon />,
    description: 'Everyone plays everyone',
  },
  {
    value: 'swiss',
    label: 'Swiss',
    icon: <SwissIcon />,
    description: 'Paired by performance',
  },
];

export function TournamentForm({
  onSubmit,
  isSubmitting = false,
  defaultValues,
}: TournamentFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<TournamentFormData>({
    resolver: yupResolver(tournamentSchema) as any,
    defaultValues: {
      name: '',
      description: '',
      format: 'single-elimination',
      maxParticipants: 8,
      isTeamGame: false,
      hasThirdPlaceMatch: false,
      seedingType: 'random',
      registrationStartDate: new Date(),
      registrationEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      startTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
      ...defaultValues,
    },
  });

  const selectedFormat = watch('format');

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{ maxWidth: 800, mx: 'auto' }}
      >
        {/* Basic Info Section */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Basic Information
          </Typography>
          <Stack spacing={2}>
            <TextField
              {...register('name')}
              label="Tournament Name"
              fullWidth
              required
              error={!!errors.name}
              helperText={errors.name?.message}
              placeholder="Enter tournament name"
            />
            <TextField
              {...register('description')}
              label="Description"
              fullWidth
              multiline
              rows={4}
              error={!!errors.description}
              helperText={errors.description?.message}
              placeholder="Describe your tournament (optional)"
            />
          </Stack>
        </Paper>

        {/* Format Section */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Tournament Format
          </Typography>
          <Controller
            name="format"
            control={control}
            render={({ field }) => (
              <FormControl component="fieldset" error={!!errors.format} fullWidth>
                <RadioGroup {...field}>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                      gap: 2,
                    }}
                  >
                    {formatOptions.map((option) => (
                      <Paper
                        key={option.value}
                        sx={{
                          p: 2,
                          cursor: 'pointer',
                          border: 2,
                          borderColor:
                            selectedFormat === option.value
                              ? 'primary.main'
                              : 'transparent',
                          transition: 'all 0.2s',
                          '&:hover': {
                            borderColor: 'primary.light',
                            boxShadow: 2,
                          },
                        }}
                        onClick={() => field.onChange(option.value)}
                      >
                        <FormControlLabel
                          value={option.value}
                          control={<Radio />}
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              {option.icon}
                              <Box>
                                <Typography variant="subtitle1">
                                  {option.label}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {option.description}
                                </Typography>
                              </Box>
                            </Box>
                          }
                          sx={{ m: 0, width: '100%' }}
                        />
                      </Paper>
                    ))}
                  </Box>
                </RadioGroup>
                {errors.format && (
                  <FormHelperText>{errors.format.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />

          <Box sx={{ mt: 3 }}>
            <Controller
              name="hasThirdPlaceMatch"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={
                    <Switch
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  }
                  label="Include third-place match"
                />
              )}
            />
          </Box>
        </Paper>

        {/* Participants Section */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Participants
          </Typography>
          <Stack spacing={2}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 2,
              }}
            >
              <TextField
                {...register('maxParticipants', { valueAsNumber: true })}
                label="Maximum Participants"
                type="number"
                fullWidth
                required
                error={!!errors.maxParticipants}
                helperText={errors.maxParticipants?.message}
                inputProps={{ min: 2, max: 256 }}
              />
              <FormControl fullWidth error={!!errors.seedingType}>
                <InputLabel id="seeding-method-label">Seeding Method</InputLabel>
                <Controller
                  name="seedingType"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      labelId="seeding-method-label"
                      label="Seeding Method"
                    >
                      <MenuItem value="random">Random</MenuItem>
                      <MenuItem value="manual">Manual</MenuItem>
                      <MenuItem value="ranked">Ranked</MenuItem>
                    </Select>
                  )}
                />
                {errors.seedingType && (
                  <FormHelperText>{errors.seedingType.message}</FormHelperText>
                )}
              </FormControl>
            </Box>
            <Controller
              name="isTeamGame"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={
                    <Switch
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  }
                  label="Team-based tournament"
                />
              )}
            />
          </Stack>
        </Paper>

        {/* Dates Section */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Schedule
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
              gap: 2,
            }}
          >
            <Controller
              name="registrationStartDate"
              control={control}
              render={({ field }) => (
                <DateTimePicker
                  label="Registration Start"
                  value={field.value}
                  onChange={(date) => field.onChange(date)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      error: !!errors.registrationStartDate,
                      helperText: errors.registrationStartDate?.message,
                    },
                  }}
                />
              )}
            />
            <Controller
              name="registrationEndDate"
              control={control}
              render={({ field }) => (
                <DateTimePicker
                  label="Registration End"
                  value={field.value}
                  onChange={(date) => field.onChange(date)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      error: !!errors.registrationEndDate,
                      helperText: errors.registrationEndDate?.message,
                    },
                  }}
                />
              )}
            />
            <Controller
              name="startTime"
              control={control}
              render={({ field }) => (
                <DateTimePicker
                  label="Tournament Start"
                  value={field.value}
                  onChange={(date) => field.onChange(date)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      error: !!errors.startTime,
                      helperText: errors.startTime?.message,
                    },
                  }}
                />
              )}
            />
          </Box>
        </Paper>

        {/* Submit Button */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Tournament...' : 'Create Tournament'}
          </Button>
        </Box>
      </Box>
    </LocalizationProvider>
  );
}

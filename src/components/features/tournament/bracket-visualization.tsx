/**
 * BracketVisualization Component
 * 
 * SVG-based bracket visualization for single elimination tournaments.
 * Displays match nodes in a tree structure with connector lines.
 * 
 * Requirements: 6.1, 6.2, 6.3, 6.4, 6.5
 */

import { useState, useRef, useCallback, MouseEvent } from 'react';
import { Box, useTheme, useMediaQuery, IconButton, ButtonGroup } from '@mui/material';
import { ZoomIn, ZoomOut, CenterFocusStrong } from '@mui/icons-material';
import type { Match } from '@/types/match.types';
import type { Participant } from '@/types/tournament.types';
import { MatchNode } from '@/components/features/match/match-node';

interface BracketVisualizationProps {
  matches: Match[];
  participants: Participant[];
  onMatchClick?: (match: Match) => void;
}

interface MatchPosition {
  match: Match;
  x: number;
  y: number;
  round: number;
}

interface ConnectorLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  midX: number;
}

// Layout constants
const MATCH_WIDTH = 220;
const MATCH_HEIGHT = 100;
const HORIZONTAL_SPACING = 80;
const VERTICAL_SPACING = 40;
const MATCH_NODE_HEIGHT = 90; // Actual rendered height of MatchNode

/**
 * Get participant name by ID
 */
function getParticipantName(
  participantId: string | undefined,
  participants: Participant[]
): string {
  if (!participantId) return 'TBD';
  const participant = participants.find((p) => p.id === participantId);
  return participant?.userId || participant?.teamId || 'TBD';
}

/**
 * Calculate bracket layout positions for single elimination
 */
function calculateBracketLayout(matches: Match[]): {
  positions: MatchPosition[];
  thirdPlacePosition: MatchPosition | null;
  width: number;
  height: number;
} {
  // Separate third-place match from main bracket
  const mainMatches = matches.filter((m) => !m.isThirdPlaceMatch);
  const thirdPlaceMatch = matches.find((m) => m.isThirdPlaceMatch);

  // Group matches by round
  const matchesByRound = mainMatches.reduce((acc, match) => {
    if (!acc[match.round]) {
      acc[match.round] = [];
    }
    acc[match.round].push(match);
    return acc;
  }, {} as Record<number, Match[]>);

  const rounds = Object.keys(matchesByRound)
    .map(Number)
    .sort((a, b) => a - b);
  const maxRound = Math.max(...rounds);

  const positions: MatchPosition[] = [];

  // Calculate positions for each round
  rounds.forEach((round) => {
    const roundMatches = matchesByRound[round];
    const matchesInRound = roundMatches.length;
    const x = round * (MATCH_WIDTH + HORIZONTAL_SPACING);

    // Calculate vertical spacing based on round
    const verticalMultiplier = Math.pow(2, maxRound - round);
    const totalHeight = matchesInRound * MATCH_HEIGHT * verticalMultiplier;
    const startY = 0;

    roundMatches.forEach((match, index) => {
      const y =
        startY +
        index * MATCH_HEIGHT * verticalMultiplier +
        (MATCH_HEIGHT * verticalMultiplier) / 2 -
        MATCH_HEIGHT / 2;

      positions.push({
        match,
        x,
        y,
        round,
      });
    });
  });

  // Calculate dimensions
  const width = maxRound * (MATCH_WIDTH + HORIZONTAL_SPACING) + MATCH_WIDTH;
  const maxY = Math.max(...positions.map((p) => p.y));
  const height = maxY + MATCH_HEIGHT + VERTICAL_SPACING * 2;

  // Position third-place match if it exists
  let thirdPlacePosition: MatchPosition | null = null;
  if (thirdPlaceMatch) {
    thirdPlacePosition = {
      match: thirdPlaceMatch,
      x: width / 2 - MATCH_WIDTH / 2,
      y: height + VERTICAL_SPACING,
      round: thirdPlaceMatch.round,
    };
  }

  return {
    positions,
    thirdPlacePosition,
    width,
    height: thirdPlacePosition
      ? height + MATCH_HEIGHT + VERTICAL_SPACING * 3
      : height,
  };
}

/**
 * Calculate connector lines between matches
 */
function calculateConnectorLines(positions: MatchPosition[]): ConnectorLine[] {
  const lines: ConnectorLine[] = [];

  // Group positions by round
  const positionsByRound = positions.reduce((acc, pos) => {
    if (!acc[pos.round]) {
      acc[pos.round] = [];
    }
    acc[pos.round].push(pos);
    return acc;
  }, {} as Record<number, MatchPosition[]>);

  const rounds = Object.keys(positionsByRound)
    .map(Number)
    .sort((a, b) => a - b);

  // Connect matches from each round to the next
  rounds.forEach((round) => {
    const currentRoundPositions = positionsByRound[round];
    const nextRoundPositions = positionsByRound[round + 1];

    if (!nextRoundPositions) return;

    // Pair matches (every 2 matches connect to 1 in next round)
    for (let i = 0; i < currentRoundPositions.length; i += 2) {
      const match1 = currentRoundPositions[i];
      const match2 = currentRoundPositions[i + 1];
      const nextMatch = nextRoundPositions[Math.floor(i / 2)];

      if (match1 && match2 && nextMatch) {
        const x1 = match1.x + MATCH_WIDTH;
        const y1 = match1.y + MATCH_NODE_HEIGHT / 2;
        const x2 = match2.x + MATCH_WIDTH;
        const y2 = match2.y + MATCH_NODE_HEIGHT / 2;
        const x3 = nextMatch.x;
        const y3 = nextMatch.y + MATCH_NODE_HEIGHT / 2;
        const midX = x1 + HORIZONTAL_SPACING / 2;

        // Line from match1 to midpoint
        lines.push({ x1, y1, x2: midX, y2: y1, midX });
        // Line from match2 to midpoint
        lines.push({ x1: x2, y1: y2, x2: midX, y2, midX });
        // Vertical line connecting the two
        lines.push({ x1: midX, y1, x2: midX, y2, midX });
        // Line from midpoint to next match
        lines.push({ x1: midX, y1: y3, x2: x3, y2: y3, midX });
      }
    }
  });

  return lines;
}

/**
 * Get round label
 */
function getRoundLabel(round: number, totalRounds: number): string {
  const roundsFromEnd = totalRounds - round;
  
  if (roundsFromEnd === 0) return 'Finals';
  if (roundsFromEnd === 1) return 'Semifinals';
  if (roundsFromEnd === 2) return 'Quarterfinals';
  return `Round ${round}`;
}

/**
 * BracketVisualization component
 */
export function BracketVisualization({
  matches,
  participants,
  onMatchClick,
}: BracketVisualizationProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  // Calculate layout
  const { positions, thirdPlacePosition, width, height } =
    calculateBracketLayout(matches);
  const connectorLines = calculateConnectorLines(positions);

  // Determine if zoom controls are needed (more than 16 matches)
  const needsZoomControls = matches.length > 16;

  // Get total rounds for labeling
  const totalRounds = Math.max(...positions.map((p) => p.round));

  // Handle match click
  const handleMatchClick = useCallback(
    (match: Match) => {
      if (onMatchClick) {
        onMatchClick(match);
      }
    },
    [onMatchClick]
  );

  // Zoom controls
  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + 0.2, 2));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev - 0.2, 0.5));
  }, []);

  const handleResetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Pan controls
  const handleMouseDown = useCallback((e: MouseEvent<SVGSVGElement>) => {
    if (needsZoomControls) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  }, [needsZoomControls, pan]);

  const handleMouseMove = useCallback(
    (e: MouseEvent<SVGSVGElement>) => {
      if (isPanning && needsZoomControls) {
        setPan({
          x: e.clientX - panStart.x,
          y: e.clientY - panStart.y,
        });
      }
    },
    [isPanning, needsZoomControls, panStart]
  );

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsPanning(false);
  }, []);

  // Mobile view: render as vertical list
  if (isMobile) {
    return (
      <Box sx={{ width: '100%' }}>
        {positions.map((pos) => {
          const participant1Name = getParticipantName(
            pos.match.participant1Id,
            participants
          );
          const participant2Name = getParticipantName(
            pos.match.participant2Id,
            participants
          );

          return (
            <Box key={pos.match.id} sx={{ mb: 2 }}>
              <Box sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
                {getRoundLabel(pos.round, totalRounds)}
              </Box>
              <MatchNode
                match={pos.match}
                participant1Name={participant1Name}
                participant2Name={participant2Name}
                onClick={handleMatchClick}
              />
            </Box>
          );
        })}
        {thirdPlacePosition && (
          <Box sx={{ mt: 4 }}>
            <Box sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
              Third Place Match
            </Box>
            <MatchNode
              match={thirdPlacePosition.match}
              participant1Name={getParticipantName(
                thirdPlacePosition.match.participant1Id,
                participants
              )}
              participant2Name={getParticipantName(
                thirdPlacePosition.match.participant2Id,
                participants
              )}
              onClick={handleMatchClick}
            />
          </Box>
        )}
      </Box>
    );
  }

  // Desktop view: render as SVG bracket
  return (
    <Box
      ref={containerRef}
      sx={{
        width: '100%',
        height: '600px',
        overflow: 'hidden',
        position: 'relative',
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 1,
        bgcolor: 'background.paper',
      }}
    >
      {/* Zoom controls - only show for large brackets */}
      {needsZoomControls && (
        <Box
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            zIndex: 10,
            bgcolor: 'background.paper',
            borderRadius: 1,
            boxShadow: 2,
          }}
        >
          <ButtonGroup orientation="vertical" size="small">
            <IconButton
              onClick={handleZoomIn}
              disabled={zoom >= 2}
              aria-label="Zoom in"
            >
              <ZoomIn />
            </IconButton>
            <IconButton
              onClick={handleZoomOut}
              disabled={zoom <= 0.5}
              aria-label="Zoom out"
            >
              <ZoomOut />
            </IconButton>
            <IconButton onClick={handleResetView} aria-label="Reset view">
              <CenterFocusStrong />
            </IconButton>
          </ButtonGroup>
        </Box>
      )}

      <svg
        width={width * zoom + 100}
        height={height * zoom + 100}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px)`,
          cursor: isPanning ? 'grabbing' : needsZoomControls ? 'grab' : 'default',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {/* Connector lines */}
        <g stroke={theme.palette.divider} strokeWidth="2" fill="none">
          {connectorLines.map((line, index) => (
            <line
              key={index}
              x1={line.x1 * zoom + 50}
              y1={line.y1 * zoom + 50}
              x2={line.x2 * zoom + 50}
              y2={line.y2 * zoom + 50}
            />
          ))}
        </g>

        {/* Round labels */}
        {Array.from(new Set(positions.map((p) => p.round))).map((round) => {
          const roundPositions = positions.filter((p) => p.round === round);
          const x = roundPositions[0].x;
          return (
            <text
              key={round}
              x={x * zoom + 50}
              y={30}
              fill={theme.palette.text.secondary}
              fontSize="14"
              fontWeight="600"
            >
              {getRoundLabel(round, totalRounds)}
            </text>
          );
        })}

        {/* Match nodes */}
        {positions.map((pos) => {
          const participant1Name = getParticipantName(
            pos.match.participant1Id,
            participants
          );
          const participant2Name = getParticipantName(
            pos.match.participant2Id,
            participants
          );

          return (
            <foreignObject
              key={pos.match.id}
              x={pos.x * zoom + 50}
              y={pos.y * zoom + 50}
              width={MATCH_WIDTH * zoom}
              height={MATCH_NODE_HEIGHT * zoom}
            >
              <Box sx={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
                <MatchNode
                  match={pos.match}
                  participant1Name={participant1Name}
                  participant2Name={participant2Name}
                  onClick={handleMatchClick}
                />
              </Box>
            </foreignObject>
          );
        })}

        {/* Third place match */}
        {thirdPlacePosition && (
          <>
            <text
              x={thirdPlacePosition.x * zoom + 50}
              y={(thirdPlacePosition.y - 20) * zoom + 50}
              fill={theme.palette.text.secondary}
              fontSize="14"
              fontWeight="600"
            >
              Third Place Match
            </text>
            <foreignObject
              x={thirdPlacePosition.x * zoom + 50}
              y={thirdPlacePosition.y * zoom + 50}
              width={MATCH_WIDTH * zoom}
              height={MATCH_NODE_HEIGHT * zoom}
            >
              <Box sx={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
                <MatchNode
                  match={thirdPlacePosition.match}
                  participant1Name={getParticipantName(
                    thirdPlacePosition.match.participant1Id,
                    participants
                  )}
                  participant2Name={getParticipantName(
                    thirdPlacePosition.match.participant2Id,
                    participants
                  )}
                  onClick={handleMatchClick}
                />
              </Box>
            </foreignObject>
          </>
        )}
      </svg>
    </Box>
  );
}

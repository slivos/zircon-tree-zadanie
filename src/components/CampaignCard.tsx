import { memo } from "react";
import { Box, Text, Badge, HStack } from "@chakra-ui/react";
import type { Campaign } from "../types/index.ts";

interface Props {
  campaign: Campaign;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const statusColors: Record<Campaign["status"], { bg: string; color: string }> =
  {
    active: { bg: "green.100", color: "green.800" },
    paused: { bg: "yellow.100", color: "yellow.800" },
    completed: { bg: "gray.100", color: "gray.600" },
  };

export const CampaignCard = memo(
  ({ campaign, isSelected, onSelect }: Props) => {
    return (
      <Box
        p={4}
        bg="white"
        border="2px solid"
        borderColor={isSelected ? "blue.400" : "gray.200"}
        borderRadius="md"
        cursor="pointer"
        transition="all 0.2s"
        _hover={{ bg: "gray.50", shadow: "md" }}
        onClick={() => onSelect(campaign.id)}
      >
        <HStack justify="space-between" mb={2}>
          <Text fontWeight="semibold" fontSize="lg" color="gray.500">
            {campaign.name}
          </Text>
          <Badge
            bg={statusColors[campaign.status].bg}
            color={statusColors[campaign.status].color}
            borderRadius="full"
            px={2}
          >
            {campaign.status}
          </Badge>
        </HStack>
        <Text color="gray.600" fontSize="sm">
          {campaign.budget.toLocaleString("sk-SK")} €
        </Text>
      </Box>
    );
  },
);

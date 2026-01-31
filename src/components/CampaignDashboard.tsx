import { useState, useMemo, useCallback } from "react";
import {
  Box,
  Input,
  Text,
  VStack,
  Heading,
  SimpleGrid,
} from "@chakra-ui/react";
import { CampaignCard } from "./CampaignCard";
import type { Campaign } from "../types/index";

interface Props {
  campaigns: Campaign[];
}

export const CampaignDashboard = ({ campaigns }: Props) => {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const totalBudget = useMemo(() => {
    return campaigns.reduce((sum, c) => sum + c.budget, 0);
  }, [campaigns]);

  const filteredCampaigns = useMemo(() => {
    return campaigns
      .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => b.budget - a.budget);
  }, [campaigns, search]);

  const handleSelect = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const activeCampaigns = campaigns.filter((c) => c.status === "active").length;

  return (
    <Box p={6} maxW="1200px" mx="auto">
      <Heading size="lg" mb={6}>
        Campaign Dashboard
      </Heading>

      <SimpleGrid columns={{ base: 1, md: 3 }} gap={4} mb={6}>
        <Box p={4} bg="blue.50" borderRadius="md">
          <Text fontSize="sm" color="gray.600">
            Total Budget
          </Text>
          <Text fontSize="2xl" fontWeight="bold" color="gray.500">
            {totalBudget.toLocaleString("sk-SK")} €
          </Text>
        </Box>
        <Box p={4} bg="green.50" borderRadius="md">
          <Text fontSize="sm" color="gray.600">
            Active Campaigns
          </Text>
          <Text fontSize="2xl" fontWeight="bold" color="gray.500">
            {activeCampaigns}
          </Text>
        </Box>
        <Box p={4} bg="purple.50" borderRadius="md">
          <Text fontSize="sm" color="gray.600">
            Total Campaigns
          </Text>
          <Text fontSize="2xl" fontWeight="bold" color="gray.500">
            {campaigns.length}
          </Text>
        </Box>
      </SimpleGrid>

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search campaigns..."
        mb={4}
        size="lg"
      />

      <VStack gap={3} align="stretch">
        {filteredCampaigns.length === 0 ? (
          <Box p={8} textAlign="center" color="gray.500">
            No campaigns found.
          </Box>
        ) : (
          filteredCampaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              isSelected={selectedId === campaign.id}
              onSelect={handleSelect}
            />
          ))
        )}
      </VStack>
    </Box>
  );
};

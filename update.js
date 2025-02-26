require("dotenv").config();
const { ethers } = require("ethers");
const axios = require("axios");

const AI_ORACLE_ABI = [
  "function updateData(string _newData) external",
  "function latestData() view returns (string memory)"
];

async function main() {
  // 1. Environment variables
  const {
    MOONBEAM_TESTNET_RPC,
    PRIVATE_KEY,
    KLUSTER_API_KEY
  } = process.env;

  // 2. Initialize provider & wallet
  const provider = new ethers.JsonRpcProvider(MOONBEAM_TESTNET_RPC);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

  // 3. The deployed contract address
  const contractAddress = "INSERT-CONTRACT-ADDRESS";

  // 4. Create contract instance
  const aiDataOracle = new ethers.Contract(
    contractAddress,
    AI_ORACLE_ABI,
    wallet
  );

  // 5. Fetch or generate data from kluster.ai
  //    - kluster.ai is OpenAI-compatible, so let's do a text completion example.
  //    - The difference is just baseURL and the Bearer token for kluster.
  const baseURL = "https://api.kluster.ai/v1"; // or the correct base endpoint
  try {
    const prompt = "Can you give me valuable advice as a quote of the day? Please give only the quote and no other commentary.";
    const completionEndpoint = "/chat/completions"; // or "/completions" depending on their API version

    const response = await axios.post(
      baseURL + completionEndpoint,
      {
        model: "klusterai/Meta-Llama-3.1-8B-Instruct-Turbo",  // or whichever model kluster.ai supports
        messages: [{ role: "user", content: prompt }],
        max_tokens: 50,
        temperature: 0.9,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${KLUSTER_API_KEY}`
        }
      }
    );

    const aiText = response.data.choices[0].message.content.trim();
    console.log("Fetched data from kluster.ai:", aiText);

    // 6. Write the data to your contract
    const tx = await aiDataOracle.updateData(aiText);
    await tx.wait();
    console.log("Updated on-chain data with AI response:", aiText);

    // 7. Verify the on-chain value
    const updatedData = await aiDataOracle.latestData();
    console.log("On-chain 'latestData':", updatedData);
  } catch (error) {
    console.error("Error fetching data or updating contract:", error);
  }
}

main();


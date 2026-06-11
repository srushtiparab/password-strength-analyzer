export const analyzePassword = (password) => {
  let score = 0;
  let feedback = [];

  if (password.length >= 8) {
    score++;
  } else {
    feedback.push("Password should be at least 8 characters.");
  }

  if (/[A-Z]/.test(password)) {
    score++;
  } else {
    feedback.push("Add at least one uppercase letter.");
  }

  if (/[a-z]/.test(password)) {
    score++;
  } else {
    feedback.push("Add at least one lowercase letter.");
  }

  if (/[0-9]/.test(password)) {
    score++;
  } else {
    feedback.push("Add at least one number.");
  }

  if (/[^A-Za-z0-9]/.test(password)) {
    score++;
  } else {
    feedback.push("Add at least one special character.");
  }

  let strength = "";

  if (score <= 2) {
    strength = "Weak";
  } else if (score <= 4) {
    strength = "Medium";
  } else {
    strength = "Strong";
  }

  return { score, strength, feedback };
};

export const generatePassword = () => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

  let password = "";

  for (let i = 0; i < 14; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return password;
};
export const suggestBetterPassword = (password) => {
  if (!password) return "";

  // Remove spaces
  let improved = password.replace(/\s+/g, "");

  // Capitalize first letter
  improved =
    improved.charAt(0).toUpperCase() + improved.slice(1);

  // Add special characters if missing
  if (!/[!@#$%^&*]/.test(improved)) {
    improved += "@";
  }

  // Add number if missing
  if (!/[0-9]/.test(improved)) {
    improved += "2026";
  }

  // Add random strong ending
  improved += "#X";

  return improved;
};

export const checkUniqueness = (password) => {
  if (!password) {
    return {
      uniqueness: "Very Low",
      entropy: 0,
    };
  }

  let charsetSize = 0;

  if (/[a-z]/.test(password)) charsetSize += 26;
  if (/[A-Z]/.test(password)) charsetSize += 26;
  if (/[0-9]/.test(password)) charsetSize += 10;
  if (/[^A-Za-z0-9]/.test(password)) charsetSize += 32;

  // Entropy Formula
  const entropy = Math.round(
    password.length * Math.log2(charsetSize || 1)
  );

  let uniqueness = "";

  if (entropy < 40) {
    uniqueness = "Low";
  } else if (entropy < 70) {
    uniqueness = "Medium";
  } else {
    uniqueness = "High";
  }

  // Detect repeated patterns
  if (
    /(.)\1{2,}/.test(password) ||
    /(123|abc|qwerty|password)/i.test(password)
  ) {
    uniqueness = "Very Low";
  }

  return {
    uniqueness,
    entropy,
  };
};
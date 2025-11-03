// Password Generator Script

// DOM Elements
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const checkboxes = {
  uppercase: document.getElementById('uppercase'),
  lowercase: document.getElementById('lowercase'),
  numbers: document.getElementById('numbers'),
  symbols: document.getElementById('symbols')
};
const generateBtn = document.getElementById('generateBtn');
const passwordResult = document.getElementById('passwordResult');
const copyBtn = document.getElementById('copyBtn');
const strengthFill = document.querySelector('.strength-fill');
const strengthText = document.getElementById('strengthText');
const checkPassword = document.getElementById('checkPassword');
const checkBtn = document.getElementById('checkBtn');
const checkResult = document.getElementById('checkResult');

// Character sets
const charSets = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// Update length display
lengthSlider.addEventListener('input', () => {
  lengthValue.textContent = lengthSlider.value;
});

// Generate password
function generatePassword() {
  const length = parseInt(lengthSlider.value);
  let chars = '';
  let password = '';

  // Build character set
  Object.keys(checkboxes).forEach(key => {
    if (checkboxes[key].checked) {
      chars += charSets[key];
    }
  });

  if (chars === '') {
    alert('Please select at least one character type!');
    return;
  }

  // Generate password
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  passwordResult.value = password;
  updateStrengthIndicator(password);
}

// Copy password to clipboard
async function copyPassword() {
  if (!passwordResult.value) {
    alert('No password to copy!');
    return;
  }

  try {
    await navigator.clipboard.writeText(passwordResult.value);
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    copyBtn.classList.add('success');

    setTimeout(() => {
      copyBtn.innerHTML = originalText;
      copyBtn.classList.remove('success');
    }, 2000);
  } catch (err) {
    // Fallback for older browsers
    passwordResult.select();
    document.execCommand('copy');
    alert('Password copied to clipboard!');
  }
}

// Check password strength
function checkPasswordStrength(password) {
  if (!password) {
    checkResult.innerHTML = '<span style="color: var(--gray);">Enter a password to check its strength</span>';
    return;
  }

  let score = 0;
  let feedback = [];

  // Length check
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;

  // Character variety
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  // Common patterns
  if (/(.)\1{2,}/.test(password)) {
    score -= 1;
    feedback.push('Avoid repeated characters');
  }
  if (/123|abc|qwe/i.test(password)) {
    score -= 1;
    feedback.push('Avoid common sequences');
  }

  // Determine strength
  let strength, color;
  if (score <= 2) {
    strength = 'Weak';
    color = '#ff4444';
  } else if (score <= 4) {
    strength = 'Fair';
    color = '#ff8800';
  } else if (score <= 6) {
    strength = 'Good';
    color = '#ffff00';
  } else {
    strength = 'Strong';
    color = '#00ff00';
  }

  checkResult.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 1.5rem; font-weight: bold; color: ${color}; margin-bottom: 10px;">
        ${strength}
      </div>
      <div style="color: var(--gray); font-size: 0.9rem;">
        Score: ${score}/8
      </div>
      ${feedback.length > 0 ? '<div style="color: #ff7e5f; margin-top: 10px;">' + feedback.join('<br>') + '</div>' : ''}
    </div>
  `;

  return { strength, score, color };
}

// Update strength indicator for generated password
function updateStrengthIndicator(password) {
  const result = checkPasswordStrength(password);
  strengthText.textContent = result.strength;
  strengthText.style.color = result.color;

  const percentage = (result.score / 8) * 100;
  strengthFill.style.width = percentage + '%';
  strengthFill.style.backgroundColor = result.color;
}

// Event listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);
checkBtn.addEventListener('click', () => {
  checkPasswordStrength(checkPassword.value);
});

// Initialize
lengthValue.textContent = lengthSlider.value;

// Auto-generate on load
generatePassword();
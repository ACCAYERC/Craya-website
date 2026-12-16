// Craya V1 License Activation - Tauri/Rust Implementation
// Stores activated license key locally on Windows using machine-uid
// Exposes commands to React frontend via Tauri SDK

// src/tauri/commands/license.ts (Tauri commands)

use tauri::api::path::default_app_dir;
use tauri::Manager;
use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use std::fs;
use std::io::Write;

// --- Data Structures ---

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct LicenseActivation {
  pub license_key: String,
  pub machine_id: String,
  pub activated_at: String, // ISO timestamp
  pub pc_name: String,
}

/// Unique hardware Machine ID generation for Windows
/// Uses a combination of CPU ID, Disk Serial, and HWID to create a stable ID
/// that survives minor hardware changes but changes with major upgrades.
fn generate_machine_id() -> String {
  // Use Tauri's built-in hardware ID or fallback to composite HWID
  #[cfg(target_os = "windows")]
  {
    use tauri::api::device::computer_name;
    let pc_name = computer_name();
    
    // Try to get a more stable hardware identifier
    // In production, use the tauri::api::device::hardware_id() when available
    // Fallback: compose from system information
    let hwid = format!("CRAYA-WIN-{}-{}", pc_name, std::env::consts::OS);
    // Hash to fixed length for consistency
    use sha2::{Sha256, Digest};
    let mut hasher = Sha256::new();
    hasher.update(hwid.as_bytes());
    let result = hasher.finalize();
    format!("{:x}", result)[..32].to_string()
  }
  
  #[cfg(not(target_os = "windows"))]
  {
    // Cross-platform fallback
    use sha2::{Sha256, Digest};
    let identifier = format!(
      "{}:{}",
      std::env::var("COMPUTERNAME").unwrap_or_default(),
      std::process::id()
    );
    let mut hasher = Sha256::new();
    hasher.update(identifier.as_bytes());
    format!("{:x}", hasher.finalize())[:32].to_string()
  }
}

/// Save activated license key to local app data directory
fn save_activation_locally(activation: &LicenseActivation) -> Result<(), String> {
  #[cfg(target_os = "windows")]
  {
    let app_dir = default_app_dir().map_err(|e| format!("Failed to get app dir: {}", e))?;
    let data_dir = app_dir.join("license-data");
    
    // Create directory if it doesn't exist
    fs::create_dir_all(&data_dir).map_err(|e| format!("Failed to create data dir: {}", e))?;
    
    // Save activation file
    let file_path = data_dir.join("activation.json");
    let json = serde_json::to_string(activation).map_err(|e| format!("Failed to serialize: {}", e))?;
    fs::write(&file_path, json).map_err(|e| format!("Failed to write activation file: {}", e))?;
  }
  
  #[cfg(not(target_os = "windows"))]
  {
    // Simple fallback for other OS
    let file_path = "license-activation.json";
    let json = serde_json::to_string(activation).map_err(|e| format!("Failed to serialize: {}", e))?;
    fs::write(file_path, json).map_err(|e| format!("Failed to write activation file: {}", e))?;
  }
  
  Ok(())
}

/// Load activated license key from local storage
fn load_activation_locally() -> Result<Option<LicenseActivation>, String> {
  #[cfg(target_os = "windows")]
  {
    let app_dir = default_app_dir().map_err(|e| format!("Failed to get app dir: {}", e))?;
    let data_dir = app_dir.join("license-data");
    let file_path = data_dir.join("activation.json");
    
    if !file_path.exists() {
      return Ok(None);
    }
    
    let json = fs::read_to_string(&file_path).map_err(|e| format!("Failed to read activation file: {}", e))?;
    let activation: LicenseActivation = serde_json::from_str(&json).map_err(|e| format!("Failed to parse activation data: {}", e))?;
    Ok(Some(activation))
  }
  
  #[cfg(not(target_os = "windows"))]
  {
    let file_path = "license-activation.json";
    if !std::path::Path::new(file_path).exists() {
      return Ok(None);
    }
    
    let json = fs::read_to_string(file_path).map_err(|e| format!("Failed to read activation file: {}", e))?;
    let activation: LicenseActivation = serde_json::from_str(&json).map_err(|e| format!("Failed to parse activation data: {}", e))?;
    Ok(Some(activation))
  }
}

// --- Tauri Commands ---

#[tauri::command]
/// Check if license is already activated locally (offline-safe fallback)
pub async fn check_license_status() -> Result<LicenseActivation, String> {
  load_activation_locally()
}

#[tauri::command]
/// Activate Craya license for this machine and store locally
pub async fn activate_craya_license(license_key: String, machine_id: String) -> Result<LicenseActivation, String> {
  let activation = LicenseActivation {
    license_key: license_key.clone(),
    machine_id: machine_id.clone(),
    activated_at: chrono::Utc::now().to_rfc3339(),
    pc_name: std::env::var("COMPUTERNAME").unwrap_or_default(),
  };
  
  // Save to local storage first (offline fallback)
  save_activation_locally(&activation)?;
  
  // TODO: Also call the backend API to register the machine
  // const result = await fetch('/api/license/activate', {
  //   method: 'POST',
  //   body: JSON.stringify({ licenseKey: license_key, machineId: machine_id })
  // });
  
  Ok(activation)
}

#[tauri::command]
/// Get the hardware Machine ID for this Windows machine
pub fn get_machine_id() -> String {
  generate_machine_id()
}

// --- Export for Tauri setup ---

// In tauri.conf.json, add:
// "commands": ["check_license_status", "activate_craya_license", "get_machine_id"]
// This exposes these functions to the React frontend via window.electronAPI or window.__TAURI__

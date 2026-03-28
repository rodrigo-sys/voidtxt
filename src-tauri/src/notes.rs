use serde::{Deserialize, Serialize};
use std::{fs, path::PathBuf};
use tauri::AppHandle;

#[derive(Serialize, Deserialize)]
pub struct Note {
    filename: String,
    content: String,
}

pub struct NoteManager {
    pub dir: PathBuf,
}

impl NoteManager {
    pub fn new(dir: PathBuf) -> Self {
        fs::create_dir_all(&dir).unwrap();
        NoteManager { dir }
    }

    fn filepath(&self, filename: &str) -> PathBuf {
        self.dir.join(format!("{}.md", filename))
    }

    pub fn create(&self, filename: &str) -> Result<Note, String> {
        let content = "";
        fs::write(self.filepath(filename), content)
            .map_err(|e| format!("Failed to create note: {}", e))?;
        Ok(Note {
            filename: filename.to_string(),
            content: content.to_string(),
        })
    }

    pub fn save(&self, filename: &str, content: &str) -> Result<(), String> {
        fs::write(self.filepath(filename), content)
            .map_err(|e| format!("Failed to save note: {}", e))
    }

    pub fn delete(&self, filename: &str) -> Result<(), String> {
        fs::remove_file(self.filepath(filename))
            .map_err(|e| format!("Failed to delete note: {}", e))
    }

    pub fn rename(&self, filename: &str, new_name: &str) -> Result<(), String> {
        fs::rename(self.filepath(filename), self.filepath(new_name))
            .map_err(|e| format!("Failed to rename note: {}", e))
    }
}

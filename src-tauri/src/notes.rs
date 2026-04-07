use serde::{Deserialize, Serialize};
use std::{fs, path::PathBuf, time::SystemTime};

fn system_time_to_millis(time: SystemTime) -> i64 {
    time.duration_since(SystemTime::UNIX_EPOCH)
        .unwrap()
        .as_millis() as i64
}

#[derive(Serialize, Deserialize)]
pub struct Note {
    filename: String,
    content: String,
    modified: i64,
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
        let path = self.filepath(filename);
        fs::write(&path, content).map_err(|e| format!("Failed to create note: {}", e))?;
        let modified = system_time_to_millis(fs::metadata(&path).unwrap().modified().unwrap());
        Ok(Note {
            filename: filename.to_string(),
            content: content.to_string(),
            modified,
        })
    }

    pub fn save(&self, filename: &str, content: &str) -> Result<i64, String> {
        let path = self.filepath(filename);
        fs::write(&path, content).map_err(|e| format!("Failed to save note: {}", e))?;
        let modified = system_time_to_millis(fs::metadata(&path).unwrap().modified().unwrap());
        Ok(modified)
    }

    pub fn delete(&self, filename: &str) -> Result<(), String> {
        fs::remove_file(self.filepath(filename))
            .map_err(|e| format!("Failed to delete note: {}", e))
    }

    pub fn rename(&self, filename: &str, new_name: &str) -> Result<(), String> {
        fs::rename(self.filepath(filename), self.filepath(new_name))
            .map_err(|e| format!("Failed to rename note: {}", e))
    }

    pub fn get_all(&self) -> Result<Vec<Note>, String> {
        let mut notes = Vec::new();
        let entries = fs::read_dir(&self.dir)
            .map_err(|e| format!("Failed to read notes directory: {}", e))?;
        for entry in entries.flatten() {
            let path = entry.path();
            if path.extension().map_or(false, |e| e == "md") {
                let filename = path.file_stem().unwrap().to_string_lossy().to_string();
                let content = fs::read_to_string(&path)
                    .map_err(|e| format!("Failed to read note {}: {}", filename, e))?;
                let modified =
                    system_time_to_millis(fs::metadata(&path).unwrap().modified().unwrap());
                notes.push(Note {
                    filename,
                    content,
                    modified,
                });
            }
        }
        Ok(notes)
    }
}

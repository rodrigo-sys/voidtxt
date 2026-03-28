use std::sync::Mutex;
use tauri::{Manager, State};
mod notes;
use notes::{Note, NoteManager};

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/

#[tauri::command]
fn create_note(state: State<Mutex<NoteManager>>, filename: &str) -> Result<Note, String> {
    state.lock().unwrap().create(filename)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let notes_dir = app.path().app_data_dir().unwrap().join("notes");
            app.manage(Mutex::new(NoteManager::new(notes_dir)));
            Ok(())
        })
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![create_note])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

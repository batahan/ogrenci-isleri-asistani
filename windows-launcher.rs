#![cfg_attr(windows, windows_subsystem = "windows")]
use std::{fs, io, path::Path, process::Command};

fn launch() -> io::Result<()> {
    let exe = std::env::current_exe()?;
    let directory = exe.parent().ok_or_else(|| io::Error::other("Missing application directory"))?;
    let page = directory.join("index.html");
    if !page.is_file() {
        return Err(io::Error::new(io::ErrorKind::NotFound, "index.html"));
    }
    open_page(&fs::canonicalize(page)?)
}

fn open_page(page: &Path) -> io::Result<()> {
    Command::new("explorer.exe").arg(page).spawn().map(|_| ())
}

fn main() -> std::process::ExitCode {
    match launch() {
        Ok(()) => std::process::ExitCode::SUCCESS,
        Err(error) => {
            eprintln!("Öğrenci İşleri Asistanı: {error}");
            std::process::ExitCode::FAILURE
        }
    }
}

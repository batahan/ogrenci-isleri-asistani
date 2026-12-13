#![windows_subsystem = "windows"]
use std::{ffi::OsStr, os::windows::ffi::OsStrExt, ptr::null};

#[link(name="shell32")]
extern "system" {
    fn ShellExecuteW(hwnd: isize, op: *const u16, file: *const u16, args: *const u16, dir: *const u16, show: i32) -> isize;
}
#[link(name="user32")]
extern "system" {
    fn MessageBoxW(hwnd: isize, msg: *const u16, title: *const u16, flags: u32) -> i32;
}
fn wide(s: impl AsRef<OsStr>) -> Vec<u16> {
    s.as_ref().encode_wide().chain(Some(0)).collect()
}
fn launch() -> Result<(),String> {
    let exe=std::env::current_exe().map_err(|e|e.to_string())?;
    for name in ["index.html","core.js","assistant.js","app.js","examples.js","excel.js","i18n.js","style.css"] {
        if !exe.with_file_name(name).is_file(){
            return Err(format!("{} bulunamadı. ZIP dosyasının tamamını aynı klasöre çıkarın.", name));
        }
    }
    let page=wide(exe.with_file_name("index.html"));
    let result=unsafe{ShellExecuteW(0,wide("open").as_ptr(),page.as_ptr(),null(),null(),1)};
    if result<=32 {return Err(format!("Tarayıcı açılamadı ({}). index.html dosyasını tarayıcıda açın.",result));}
    Ok(())
}
fn main()->std::process::ExitCode {
    if let Err(e)=launch(){
        unsafe{MessageBoxW(0,wide(e).as_ptr(),wide("Öğrenci İşleri Asistanı").as_ptr(),16);}
        return std::process::ExitCode::FAILURE;
    }
    std::process::ExitCode::SUCCESS
}

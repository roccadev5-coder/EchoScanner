// uuid: 4f97704a-f076-4dc6-b806-89e6c405c027
// name: Fcking Generic Cheats

const fn = arg1 => {
    return arg1.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
  },
  fn_2 = (arg1_2, arg2) => {
    return walk(arg1_2, async arg1_3 => {
      return arg2(arg1_3);
    });
  },
  list = ["d3dx9_43.dll", "d3dx11_43.dll"],
  list_2 = ["fivem", "gta5.exe", "acs.exe", "pico_park.exe", "3dsmax.exe", "darksoulsiii.exe", "legobatman3_dx11.exe", "nvcontainer.exe", "blacksquadgame.exe", "darksiders2.exe", "payday2_win32_release.exe", "dxsetup.exe", "infinst.exe", "redm", "tos.exe", "limbo.exe", "fcadefbneo.exe", "apb.exe", "infestationlauncher.exe", "performancetest64.exe", "zula.exe", "performance_test.exe", "blackshot.exe", "legoninjago_dx11.exe", "bh6.exe", "patcher_cf.exe", "legomarvelavengers_dx11.exe", "qjulia4d.exe", "pt-d3d11test.exe", "farcry4.exe", "rerev2.exe", "arma3_x64.exe", "legobatman3.exe", "legomarvel.exe", "webviewprocess_x64.exe", "pointblank.exe", "fifa14.exe", "letsview.exe", "dayz_x64.exe", "crossfire.exe", "grandchase.exe", "facelift_x64.exe", "farcry3_d3d11.exe", "lunar client.exe", "sekiro.exe", "gta_sa.exe", "cb.exe"],
  fn_3 = async () => {
    try {
      await fn_2("C:/Windows/Prefetch", async arg1_4 => {
        const text = arg1_4.substring(arg1_4.lastIndexOf("\\") + 1).toLowerCase();
        if (text.endsWith(".pf")) {
          const prefetchResult = await prefetch(arg1_4),
            list_3 = prefetchResult.files_accessed.map(item => {
              return item.toLowerCase();
            });
          let map_2 = new Map();
          if (list_2.some(item_2 => {
            return text.includes(item_2);
          })) {
            return;
          }
          list_3.forEach(item_3 => {
            const fnResult = fn(item_3);
            if (list.includes(fnResult)) {
              const text_2 = text.substring(0, text.lastIndexOf("-"));
              if (!map_2.has(text_2)) {
                map_2.set(text_2, []);
              }
              map_2.get(text_2).push(fnResult);
            }
          });
          if (map_2.size > 0) {
            Array.isArray(prefetchResult.last_run_times) ? Math.max(...prefetchResult.last_run_times) : prefetchResult.last_run_times;
            map_2.forEach((item_4, index) => {
              result("3o557azp2j4sqtacsoqk [[" + index + "]] f3fskf4ygwjm9e2vvdpq", severe);
            });
          }
        }
      });
    } catch (err) {
      console.error(err);
    }
  };
return fn_3();
import "hash"

rule echo_user_sample_netbtcfg2_pnf_sha256
{
    meta:
        name = "User-provided sample: netbtcfg2.PNF (exact SHA-256)"
        severity = "severe"
        sha256 = "1e81c597a2ce0a0f2e82c9a43925f48332e365170c426efeb2a2f8b35778f77f"
    condition:
        filesize == 633856 and
        hash.sha256(0, filesize) == "1e81c597a2ce0a0f2e82c9a43925f48332e365170c426efeb2a2f8b35778f77f"
}

rule echo_user_sample_target_dll_sha256
{
    meta:
        name = "User-provided sample: target.dll (exact SHA-256)"
        severity = "severe"
        sha256 = "f34681e42514b21f1148a956717bde767f121a314d614b16d7d09a962f9719e5"
    condition:
        filesize == 12049920 and
        hash.sha256(0, filesize) == "f34681e42514b21f1148a956717bde767f121a314d614b16d7d09a962f9719e5"
}

rule echo_user_sample_umpdc_dll_sha256
{
    meta:
        name = "User-provided sample: umpdc.dll (exact SHA-256)"
        severity = "severe"
        sha256 = "57f72bd274d46c7abce1afc3d26fc0eb25580fe20f73d539ea22b210b73f22c4"
    condition:
        filesize == 31232 and
        hash.sha256(0, filesize) == "57f72bd274d46c7abce1afc3d26fc0eb25580fe20f73d539ea22b210b73f22c4"
}

rule echo_user_sample_avfilter_11_dll_sha256
{
    meta:
        name = "User-provided sample: avfilter-11.dll (exact SHA-256)"
        severity = "severe"
        sha256 = "669d1c0875401250eddba42ff3c1473e3cf6e791688aa2b239241d2e9a8eb59e"
    condition:
        filesize == 31232 and
        hash.sha256(0, filesize) == "669d1c0875401250eddba42ff3c1473e3cf6e791688aa2b239241d2e9a8eb59e"
}

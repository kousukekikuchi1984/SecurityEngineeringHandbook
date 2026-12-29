package main

import (
	"errors"
	"fmt"
	"os"
	"syscall"
)

func check(path string, writable bool) {
	info, err := os.Stat(path)
	if err != nil || info.Sys().(*syscall.Stat_t).Uid != 10001 {
		panic("wrong directory owner")
	}
	err = os.WriteFile(path+"/result", []byte("preview"), 0600)
	if writable && err != nil {
		panic(err)
	}
	if !writable && !errors.Is(err, syscall.EROFS) {
		panic("expected read-only filesystem")
	}
	fmt.Println(path, "writable:", writable)
}

func main() {
	if os.Getuid() != 10001 {
		panic("wrong uid")
	}
	check("/work", false)
	check("/out", os.Args[1] == "writable")
}

jest.mock("./config", () => ({ ACCESS_CONTROL_ENABLED: true }));

import { render, screen } from "@testing-library/react";
import { AccessGate } from "./AccessGate";
import { useAccessStore } from "./useAccessStore";
import type { CurrentUser } from "./types";

describe("AccessGate", () => {
    afterEach(() => {
        useAccessStore.getState().setCurrentUser(null);
    });

    it("hiển thị nội dung dự phòng khi người dùng thiếu quyền", () => {
        render(
            <AccessGate
                rule={{ permissions: ["template:write"] }}
                fallback={<p>Không đủ quyền</p>}
            >
                <p>Nội dung được bảo vệ</p>
            </AccessGate>,
        );

        expect(screen.getByText("Không đủ quyền")).toBeInTheDocument();
        expect(screen.queryByText("Nội dung được bảo vệ")).not.toBeInTheDocument();
    });

    it("hiển thị nội dung khi người dùng có quyền phù hợp", () => {
        const user: CurrentUser = {
            id: "teacher-1",
            name: "Giáo viên",
            roles: ["teacher"],
            permissions: ["template:write"],
        };
        useAccessStore.getState().setCurrentUser(user);

        render(
            <AccessGate rule={{ permissions: ["template:write"] }}>
                <p>Nội dung được bảo vệ</p>
            </AccessGate>,
        );

        expect(screen.getByText("Nội dung được bảo vệ")).toBeInTheDocument();
    });
});

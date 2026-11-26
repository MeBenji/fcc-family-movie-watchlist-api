export function authorizeModification(req, res, next) {
    const targetUserId = Number(req.params.userId);
    
    const isParent = req.user.role === "parent";
    const isChild = req.user.role === "child";
    const isSelfTarget = req.user.id === targetUserId;

    if (isParent || (isChild && isSelfTarget)) {
        return next();
    }

    res
        .status(403)
        .json({ "error": "Access denied" });
}